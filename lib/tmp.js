import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import url from "node:url";
import File from "#lib/file";
import { isPlainObject } from "#lib/utils";
import Uuid from "#lib/uuid";

const tmpItems = new Set(),
    finalizationRegistry = new FinalizationRegistry( tmpItem => tmpItem.destroy() );

var defaultTmpDir = os.tmpdir();

process.setMaxListeners( process.getMaxListeners() + 1 );

process.on( "exit", () => {
    for ( const tmpItem of tmpItems ) {
        tmpItem.destroySync();
    }
} );

class TmpItem {
    #path;
    #destroyed = false;

    constructor ( tmp, fsPath ) {
        this.#path = fsPath;

        tmpItems.add( this );

        finalizationRegistry.register( tmp, this, this );
    }

    // properties
    get path () {
        return this.#path;
    }

    get isDestroyed () {
        return this.#destroyed;
    }

    // public
    async destroy () {
        if ( this.#destroyed ) return;

        await fs.promises.rm( this.#path, {
            "recursive": true,
            "force": true,
        } );

        this.#destroyed = true;

        tmpItems.delete( this );

        finalizationRegistry.unregister( this );
    }

    destroySync () {
        if ( this.#destroyed ) return;

        fs.rmSync( this.#path, {
            "recursive": true,
            "force": true,
        } );

        this.#destroyed = true;

        tmpItems.delete( this );

        finalizationRegistry.unregister( this );
    }
}

const Tmp = Super =>
    class extends ( Super || class {} ) {
        #tmpItem;

        constructor ( fsPath, options ) {
            super( options );

            this.#tmpItem = new TmpItem( this, fsPath );
        }

        // static
        static get defaultTmpDir () {
            return defaultTmpDir;
        }

        static setDefaultTmpDir ( tmpDir ) {
            if ( tmpDir ) {
                defaultTmpDir = tmpDir;
            }
        }

        // properties
        get path () {
            return this.#tmpItem.path;
        }

        get isDestroyed () {
            return this.#tmpItem.isDestroyed;
        }

        // public
        toString () {
            return this.path;
        }

        destroy () {
            this.#tmpItem.destroySync();
        }

        [ Symbol.dispose ] () {
            this.#tmpItem.destroySync();
        }

        async [ Symbol.asyncDispose ] () {
            return this.#tmpItem.destroy();
        }
    };

export class TmpFile extends Tmp( File ) {
    #name;

    constructor ( filePath ) {
        var tmpDir, name, extname, type, lastModified;

        if ( isPlainObject( filePath ) ) {
            ( { "path": filePath, tmpDir, name, extname, type, lastModified } = filePath );
        }

        if ( filePath ) {
            name = null;

            // File
            if ( filePath instanceof File ) {
                ( { "path": filePath, type } = filePath );
            }

            // string
            else if ( typeof filePath === "string" ) {

                // file url
                if ( filePath.startsWith( "file:" ) ) {
                    filePath = url.fileURLToPath( filePath );
                }
            }

            // file url
            else if ( filePath instanceof URL ) {
                filePath = url.fileURLToPath( filePath );
            }
            else {
                throw new TypeError( "Path is not valid" );
            }
        }

        filePath ||= path.join( tmpDir || defaultTmpDir, Uuid.v4() + ( extname || "" ) );

        super( filePath, {
            "path": filePath,
            type,
            lastModified,
        } );

        if ( name ) {
            this.#name = path.basename( name ) + ( extname || "" );
        }
    }

    // static
    static new ( tmpFile ) {
        if ( tmpFile instanceof this ) {
            return tmpFile;
        }
        else {
            return new this( tmpFile );
        }
    }

    // properties
    get name () {
        return this.#name || super.name;
    }

    // public
    [ Symbol.for( "nodejs.util.inspect.custom" ) ] ( depth, options, inspect ) {
        const spec = {};

        if ( this.path ) spec.path = this.path;
        if ( this.name ) spec.name = this.name;
        if ( this.type ) spec.type = this.type;

        return `${ this.constructor.name }: ${ inspect( spec, options ) }`;
    }
}

export class TmpDir extends Tmp() {
    constructor ( dirPath ) {
        let tmpDir, mkdir;

        if ( isPlainObject( dirPath ) ) {
            ( { "path": dirPath, tmpDir, mkdir } = dirPath );
        }

        if ( dirPath ) {
            if ( typeof dirPath === "string" ) {
                if ( dirPath.startsWith( "file:" ) ) {
                    dirPath = url.fileURLToPath( dirPath );
                }
            }
            else if ( dirPath instanceof URL ) {
                dirPath = url.fileURLToPath( dirPath );
            }
            else {
                throw "Path is not valid";
            }
        }

        dirPath ||= path.join( tmpDir || defaultTmpDir, Uuid.v4() );

        super( dirPath );

        if ( mkdir !== false ) {
            fs.mkdirSync( this.path, {
                "recursive": true,
            } );
        }
    }

    // static
    static async new ( dirPath ) {
        if ( dirPath instanceof this ) {
            return dirPath;
        }
        else {
            let mkdir;

            if ( isPlainObject( dirPath ) ) {
                dirPath = {
                    ...dirPath,
                };

                mkdir = dirPath.mkdir;
            }
            else {
                dirPath = {
                    "path": dirPath,
                };
            }

            dirPath.mkdir = false;

            const tmpDir = new this( dirPath );

            if ( mkdir !== false ) {
                await fs.promises.mkdir( tmpDir.path, {
                    "recursive": true,
                } );
            }

            return tmpDir();
        }
    }

    // public
    [ Symbol.for( "nodejs.util.inspect.custom" ) ] ( depth, options, inspect ) {
        const spec = {};

        if ( this.path ) spec.path = this.path;

        return "TmpDir: " + inspect( spec, options );
    }
}
