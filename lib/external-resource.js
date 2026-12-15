import crypto from "node:crypto";
import Events from "node:events";
import fs from "node:fs";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { extract as extractTar } from "tar";

const DEFAULT_CHECK_TIMEOUT = 1000 * 60 * 60 * 24, // 24 hours
    RENAME_MAX_ATTEMPTS = 5,
    RENAME_RETRY_CODES = new Set( [ "EPERM", "EBUSY", "EACCES" ] ),
    REPLACE_MAX_ATTEMPTS = 10,
    REPLACE_RETRY_CODES = new Set( [ "ENOTEMPTY", "EEXIST" ] ),
    LOCK_RETRY_CODES = new Set( [ "EEXIST", "EPERM", "EBUSY" ] ),
    LOCK_RETRY_INTERVAL = 200,
    LOCK_UPDATE_INTERVAL = 1000 * 5,
    LOCK_STALE_TIMEOUT = 1000 * 30,
    LOCK_WAIT_TIMEOUT = 1000 * 60 * 5;

export default class ExternalResource extends Events {
    #id;
    #location;
    #repositoryOwner;
    #repositoryName;
    #tag;
    #resourceName;
    #indexPath;
    #lockPath;
    #remoteIndexUrl;
    #downloadUrl;
    #isInstalled;
    #autoUpdate;
    #index;

    constructor ( id, location, { autoUpdate } = {} ) {
        super();

        this.#id = id;
        this.#location = location;
        this.#autoUpdate = Boolean( autoUpdate );

        [ this.#repositoryOwner, this.#repositoryName, this.#tag, this.#resourceName ] = id.split( "/", 4 );

        this.#indexPath = this.#location + ".json";
        this.#lockPath = this.#location + ".lock";

        this.#remoteIndexUrl = `https://github.com/${ this.#repositoryOwner }/${ this.#repositoryName }/releases/download/${ this.#tag }/${ this.#resourceName }.json`;

        this.#downloadUrl = `https://github.com/${ this.#repositoryOwner }/${ this.#repositoryName }/releases/download/${ this.#tag }/${ this.#resourceName }.tar.gz`;
    }

    // properties
    get id () {
        return this.#id;
    }

    get isInstalled () {
        if ( this.#isInstalled == null ) {
            this.#readIndexSync();
        }

        return this.#isInstalled;
    }

    get location () {
        return this.#location;
    }

    get autoUpdate () {
        return this.#autoUpdate;
    }

    get etag () {
        return this.#index?.etag;
    }

    get expires () {
        return this.#index?.expires;
    }

    get isExpired () {
        return Boolean( this.expires ) && this.expires.epochMilliseconds <= Date.now();
    }

    get meta () {
        return this.#index?.meta;
    }

    get lastChecked () {
        return this.#index?.lastChecked;
    }

    get lastUpdated () {
        return this.#index?.lastUpdated;
    }

    // public
    async check ( { remote } = {} ) {
        const res = await this.update( {
            remote,
            "silent": true,
        } );

        if ( !res.ok && res.status !== 304 ) {
            throw new Error( `Unable to update resource "${ this.id }": ${ res }` );
        }

        return this;
    }

    async update ( { remote, force, silent } = {} ) {

        // fast path, the lock is not required if there is nothing to update
        const localIndex = await this.#readIndex();

        if ( localIndex?.etag && !this.#isRemoteRequired( remote ) ) return result( 304 );

        // only one process at a time can update the resource
        const unlock = await this.#acquireLock();

        try {
            return await this.#update( { remote, force, silent } );
        }
        finally {
            await unlock();
        }
    }

    toString () {
        return this.#id;
    }

    toJSON () {
        return this.#id;
    }

    getResourcePath ( resource ) {
        return path.join( this.location, resource );
    }

    // private
    #isRemoteRequired ( remote ) {

        // remote check is requested
        if ( remote ) return true;

        // resource is expired
        if ( this.isExpired ) return true;

        // last checked interval
        if ( this.lastChecked && this.lastChecked.epochMilliseconds + DEFAULT_CHECK_TIMEOUT < Date.now() ) return true;

        return false;
    }

    async #update ( { remote, force, silent } = {} ) {
        const localIndex = await this.#readIndex(),
            isInstalled = Boolean( localIndex?.etag ),
            errorOnRemoteFailed = !isInstalled || Boolean( remote );

        let res, remoteIndex;

        if ( this.#isRemoteRequired( remote ) ) remote = true;

        // resource exists
        if ( isInstalled && !remote ) return result( 304 );

        // download remote index
        res = await this.#getRemoteIndex();

        if ( res.ok ) {
            remoteIndex = res.data;
        }
        else if ( errorOnRemoteFailed ) {
            return res;
        }
        else {
            return result( 304 );
        }

        remoteIndex.lastUpdated = localIndex?.lastUpdated;

        try {
            if ( remoteIndex.buildDate ) remoteIndex.buildDate = Temporal.Instant.from( remoteIndex.buildDate );
            if ( remoteIndex.expires ) remoteIndex.expires = Temporal.Instant.from( remoteIndex.expires );
        }
        catch ( e ) {
            return result.fromError( e, { "log": false } );
        }

        // update is not required
        if ( isInstalled && !force && remoteIndex.etag === localIndex.etag ) {
            await this.#writeIndex( remoteIndex );

            return result( 304 );
        }

        // update
        let tmpDir;

        try {
            tmpDir = await this.#createTmpDir();

            res = await fetch( this.#downloadUrl ).catch( e =>
                result.fromError( e, {
                    "log": false,
                } ) );
            if ( !res.ok ) throw result( res );

            // unpack to the temporary directory
            await extractTar( {
                "input": res.body,
                "cwd": tmpDir,
            } );

            // replace the resource directory
            await this.#replaceResourceDir( tmpDir );

            res = result( 200 );
        }
        catch ( e ) {
            res = result.fromError( e, { "log": false } );
        }

        if ( tmpDir ) {
            await this.#removePath( tmpDir );
        }

        // update failed
        if ( !res.ok ) {

            // update index
            await this.#writeIndex( localIndex );

            if ( errorOnRemoteFailed ) {
                return res;
            }
            else {
                return result( [ 304, res.statusText ] );
            }
        }

        remoteIndex.lastUpdated = Temporal.Now.instant();

        await this.#writeIndex( remoteIndex );

        if ( !silent ) this.emit( "update", this );

        return result( [ 200, "Updated" ] );
    }

    async #acquireLock () {
        const deadline = Date.now() + LOCK_WAIT_TIMEOUT;

        await this.#createParentDir();

        while ( true ) {
            try {
                await fs.promises.mkdir( this.#lockPath );

                break;
            }
            catch ( e ) {

                // windows: a directory, that is being removed, can't be created
                if ( !LOCK_RETRY_CODES.has( e.code ) ) throw e;
            }

            // the lock was abandoned by a dead process, try again immediately
            if ( await this.#removeStaleLock() ) continue;

            if ( Date.now() >= deadline ) {
                throw new Error( `Unable to acquire the lock "${ this.#lockPath }" for resource "${ this.#id }"` );
            }

            await sleep( LOCK_RETRY_INTERVAL );
        }

        // the lock is alive while its mtime is updated, utimes accepts seconds
        const timer = setInterval( () => {
            const now = Date.now() / 1000;

            fs.promises.utimes( this.#lockPath, now, now ).catch( e => null );
        }, LOCK_UPDATE_INTERVAL );

        timer.unref();

        return async () => {
            clearInterval( timer );

            await this.#removePath( this.#lockPath );
        };
    }

    async #removeStaleLock () {
        let stat;

        try {
            stat = await fs.promises.stat( this.#lockPath );
        }
        catch ( e ) {
            return e.code === "ENOENT";
        }

        if ( Date.now() - stat.mtimeMs < LOCK_STALE_TIMEOUT ) return false;

        // rename is atomic, so only one process wins
        const staleDir = await this.#createTmpPath();

        try {
            await this.#rename( this.#lockPath, staleDir );
        }
        catch {
            return false;
        }

        await this.#removePath( staleDir );

        return true;
    }

    async #readIndex () {
        const index = await fs.promises.readFile( this.#indexPath ).catch( e => null );

        return this.#processIndex( index );
    }

    #readIndexSync () {
        let index;

        try {
            index = fs.readFileSync( this.#indexPath );
        }
        catch {}

        return this.#processIndex( index );
    }

    async #writeIndex ( index ) {
        const { lastUpdated, ...rest } = index || {};

        delete rest.id;
        delete rest.lastChecked;

        index = {
            "id": this.#id,
            "lastChecked": Temporal.Now.instant(),
            lastUpdated,
            ...rest,
        };

        this.#index = index;

        await this.#createParentDir();

        // write index
        await this.#writeFileAtomic( this.#indexPath, JSON.stringify( index, null, 4 ) + "\n" );

        this.#isInstalled = Boolean( index.lastUpdated );
    }

    async #writeFileAtomic ( file, data ) {
        const tmpFile = path.join( path.dirname( file ), `.${ path.basename( file ) }.${ crypto.randomUUID() }.tmp` );

        try {
            await fs.promises.writeFile( tmpFile, data );

            await this.#rename( tmpFile, file );
        }
        finally {
            await this.#removePath( tmpFile );
        }
    }

    async #createParentDir () {
        return fs.promises.mkdir( path.dirname( this.#location ), {
            "recursive": true,
        } );
    }

    async #createTmpDir () {
        await this.#createParentDir();

        return fs.promises.mkdtemp( path.join( path.dirname( this.#location ), ".tmp-" ) );
    }

    async #replaceResourceDir ( source ) {
        let lastError;

        for ( let attempt = 1; attempt <= REPLACE_MAX_ATTEMPTS; attempt++ ) {
            try {
                return await this.#swapResourceDir( source );
            }
            catch ( e ) {
                if ( !REPLACE_RETRY_CODES.has( e.code ) ) throw e;

                lastError = e;

                await sleep( attempt * 100 );
            }
        }

        throw lastError;
    }

    async #swapResourceDir ( source ) {
        let backupDir,
            hasBackup = false,
            keepBackup = false;

        try {

            // backup path must not exist, windows can't rename a directory to an existing one
            backupDir = await this.#createTmpPath();

            // move the old directory to the backup
            try {
                await this.#rename( this.#location, backupDir );

                hasBackup = true;
            }
            catch ( e ) {
                if ( e.code === "EXDEV" ) {

                    // the directory can't be renamed (overlayfs lower layer, mount point), copy it instead
                    await fs.promises.cp( this.#location, backupDir, {
                        "recursive": true,
                        "force": true,
                    } );

                    hasBackup = true;

                    try {
                        await this.#removePath( this.#location );
                    }
                    catch ( e ) {

                        // the location is partially removed, the backup is the only complete copy
                        keepBackup = true;

                        throw e;
                    }
                }
                else if ( e.code !== "ENOENT" ) {
                    throw e;
                }
            }

            // move the new directory in place
            try {
                await this.#rename( source, this.#location );
            }
            catch ( e ) {

                // the location was populated by another process, nothing to roll back
                if ( hasBackup && !REPLACE_RETRY_CODES.has( e.code ) ) {

                    // rollback
                    try {
                        await this.#rename( backupDir, this.#location );
                    }
                    catch {

                        // do not destroy the only remaining copy of the old resource
                        keepBackup = true;
                    }
                }

                throw e;
            }
        }
        finally {
            if ( backupDir && !keepBackup ) {
                await this.#removePath( backupDir );
            }
        }
    }

    // returns a unique path, which is not created
    async #createTmpPath () {
        await this.#createParentDir();

        return path.join( path.dirname( this.#location ), `.tmp-${ crypto.randomUUID() }` );
    }

    async #rename ( from, to ) {
        let attempt = 0;

        while ( true ) {
            try {
                return await fs.promises.rename( from, to );
            }
            catch ( e ) {
                attempt++;

                // windows: files can be temporarily locked by an antivirus or an indexer
                if ( attempt >= RENAME_MAX_ATTEMPTS || !RENAME_RETRY_CODES.has( e.code ) ) throw e;

                await sleep( attempt * 100 );
            }
        }
    }

    async #removePath ( filePath ) {
        return fs.promises.rm( filePath, {
            "recursive": true,
            "force": true,
        } );
    }

    #processIndex ( index ) {
        this.#isInstalled = false;

        if ( index ) {

            // corrupted index is treated as missing
            try {
                index = JSON.parse( index );

                if ( index.buildDate ) index.buildDate = Temporal.Instant.from( index.buildDate );
                if ( index.lastChecked ) index.lastChecked = Temporal.Instant.from( index.lastChecked );
                if ( index.expires ) index.expires = Temporal.Instant.from( index.expires );

                if ( index.lastUpdated ) {
                    index.lastUpdated = Temporal.Instant.from( index.lastUpdated );

                    this.#isInstalled = true;
                }
            }
            catch {
                index = null;
                this.#isInstalled = false;
            }
        }
        else {
            index = null;
        }

        this.#index = index;

        return index;
    }

    async #getRemoteIndex () {
        const res = await fetch( this.#remoteIndexUrl ).catch( e =>
            result.fromError( e, {
                "log": false,
            } ) );

        if ( !res.ok ) return result( res.status );

        return res
            .json()
            .then( remoteIndex => result( 200, remoteIndex ) )
            .catch( e => result.fromError( e, { "log": false } ) );
    }
}
