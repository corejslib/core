import crypto from "node:crypto";
import Events from "node:events";
import fs from "node:fs";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { extract as extractTar } from "tar";

const DEFAULT_CHECK_TIMEOUT = 1000 * 60 * 60 * 24, // 24 hours
    RENAME_MAX_ATTEMPTS = 5,
    RENAME_RETRY_CODES = new Set( [ "EPERM", "EBUSY", "EACCES" ] ),
    LINK_UNSUPPORTED_CODES = new Set( [ "EPERM", "EACCES", "ENOSYS", "ENOTSUP", "EOPNOTSUPP", "EINVAL" ] ),
    LOCK_RETRY_CODES = new Set( [ "EEXIST", "EPERM", "EBUSY" ] ),
    LOCK_RETRY_INTERVAL = 200,
    LOCK_UPDATE_INTERVAL = 1000 * 5,
    LOCK_STALE_TIMEOUT = 1000 * 30,
    LOCK_WAIT_TIMEOUT = 1000 * 60 * 5,
    VERSION_HASH_RE = /^[0-9a-f]{16}$/v;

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

            // switch the resource to the new version
            await this.#installVersion( tmpDir, remoteIndex.etag );

            // the directory is now owned by the version
            tmpDir = null;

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

        // remove old versions, the new one is already in use
        await this.#removeOldVersions();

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

    #getVersionPath ( etag ) {
        return `${ this.#location }.${ etag.slice( 0, 16 ) }`;
    }

    async #installVersion ( source, etag ) {
        const versionPath = this.#getVersionPath( etag );

        // the version directory with the same etag can be left from the failed update
        await this.#removePath( versionPath );

        // the directory is in the same parent, so it is never moved between layers
        await this.#rename( source, versionPath );

        try {
            await this.#switchLink( versionPath );
        }
        catch ( e ) {
            await this.#removePath( versionPath );

            throw e;
        }
    }

    async #switchLink ( versionPath ) {
        const tmpLink = await this.#createTmpPath();

        try {

            // junction type is used on windows only, it does not require privileges
            await fs.promises.symlink( path.resolve( versionPath ), tmpLink, "junction" );
        }
        catch ( e ) {
            if ( !LINK_UNSUPPORTED_CODES.has( e.code ) ) throw e;

            // links are not supported by the file system (vmware hgfs), replace the directory
            return this.#swapDir( versionPath );
        }

        try {
            const stat = await fs.promises.lstat( this.#location ).catch( e => null );

            // the location is a real directory, created by the previous version of the library or by the image build
            if ( stat && !stat.isSymbolicLink() ) {
                await this.#migrateLocation();
            }

            // rename of a link is atomic, the location always points to a complete version
            await this.#replaceLink( tmpLink );
        }
        finally {
            await this.#removeLink( tmpLink );
        }
    }

    async #replaceLink ( link ) {

        // windows: rename can't replace an existing directory or junction
        if ( process.platform !== "win32" ) {
            return this.#rename( link, this.#location );
        }

        const backupPath = await this.#createTmpPath();

        let hasBackup = false;

        // move the old link aside, the target of the link is not touched
        try {
            await this.#rename( this.#location, backupPath );

            hasBackup = true;
        }
        catch ( e ) {
            if ( e.code !== "ENOENT" ) throw e;
        }

        // move the new link in place
        try {
            await this.#rename( link, this.#location );
        }
        catch ( e ) {

            // rollback
            if ( hasBackup ) {
                await this.#rename( backupPath, this.#location ).catch( e => null );
            }

            throw e;
        }

        if ( hasBackup ) await this.#removeLink( backupPath );
    }

    // fallback for file systems without links, the location becomes a real directory
    async #swapDir ( source ) {
        const backupPath = await this.#createTmpPath();

        let hasBackup = false,
            keepBackup = false;

        try {

            // move the old location (a directory or a link) to the backup
            try {
                await this.#rename( this.#location, backupPath );

                hasBackup = true;
            }
            catch ( e ) {
                if ( e.code !== "ENOENT" ) throw e;
            }

            // move the new version in place
            try {
                await this.#rename( source, this.#location );
            }
            catch ( e ) {
                if ( hasBackup ) {

                    // rollback
                    try {
                        await this.#rename( backupPath, this.#location );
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
            if ( hasBackup && !keepBackup ) {
                await this.#removeLink( backupPath );
            }
        }
    }

    async #migrateLocation () {
        const migratedPath = `${ this.#location }.migrated-${ crypto.randomUUID() }`;

        try {
            await this.#rename( this.#location, migratedPath );
        }
        catch ( e ) {
            if ( e.code !== "EXDEV" ) throw e;

            // the directory is in the lower layer of overlayfs and can't be renamed, copy it
            await fs.promises.cp( this.#location, migratedPath, {
                "recursive": true,
            } );

            await this.#removePath( this.#location );
        }

        // the old content is not used any more
        await this.#removePath( migratedPath );
    }

    async #removeOldVersions () {
        const dir = path.dirname( this.#location ),
            current = path.basename( this.#getVersionPath( this.etag ) ),
            prefix = path.basename( this.#location ) + ".";

        let files;

        try {
            files = await fs.promises.readdir( dir );
        }
        catch {
            return;
        }

        for ( const file of files ) {
            if ( file === current ) continue;

            // only version directories: the location name and 16 hex characters
            if ( !file.startsWith( prefix ) || !VERSION_HASH_RE.test( file.slice( prefix.length ) ) ) continue;

            await this.#removePath( path.join( dir, file ) ).catch( e => null );
        }
    }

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

    async #removeLink ( linkPath ) {
        const stat = await fs.promises.lstat( linkPath ).catch( e => null );

        if ( !stat ) return;

        if ( stat.isSymbolicLink() ) {
            await fs.promises.unlink( linkPath ).catch( e => null );
        }
        else {
            await this.#removePath( linkPath );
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
