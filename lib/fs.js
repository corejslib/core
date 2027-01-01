import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import * as bits from "#lib/bits";
import Glob from "#lib/fs/glob";
import GlobSync from "#lib/fs/glob-sync";
import Range from "#lib/range";

const PERMISSION_INDEX = {
        "ur": 0,
        "uw": 1,
        "ux": 2,
        "gr": 3,
        "gw": 4,
        "gx": 5,
        "or": 6,
        "ow": 7,
        "ox": 8,
    },
    REPLACEMENT = "_";

let FS_IS_CASE_SENSITIVE;

// public
export function calculateMode ( mode, baseMode ) {
    if ( typeof mode === "number" ) return mode;

    if ( baseMode == null ) {
        baseMode = 0;
    }
    else if ( typeof baseMode === "string" ) {
        baseMode = calculateMode( baseMode );
    }

    if ( !isFullMode( mode ) ) {
        const fullMode = [ "?", "?", "?", "?", "?", "?", "?", "?", "?" ];

        for ( const group of mode.split( / +/v ) ) {

            // +rwx, u+rwx go-x
            const match = group.match( /^([gou]{1,3})?([+\-])([rwx]{1,3})$/v );

            if ( !match ) throw new Error( `File mode "${ mode }" is not valid` );

            const users = match[ 1 ] || "ugo",
                sign = match[ 2 ],
                permissions = match[ 3 ];

            for ( const user of users ) {
                for ( const permission of permissions ) {
                    const idx = PERMISSION_INDEX[ user + permission ];

                    fullMode[ idx ] = sign === "-"
                        ? "-"
                        : permission;
                }
            }
        }

        mode = fullMode.join( "" );
    }

    for ( let n = 0; n <= 8; n++ ) {

        // drop permission
        if ( mode[ n ] === "-" ) {
            baseMode = bits.dropBits( baseMode, 2 ** ( 8 - n ) );
        }

        // set permission
        else if ( mode[ n ] !== "?" ) {
            baseMode = bits.setBits( baseMode, 2 ** ( 8 - n ) );
        }
    }

    return baseMode;
}

export async function chmod ( filePath, mode ) {
    if ( typeof mode === "string" ) {
        let baseMode;

        if ( isBaseModeRequired( mode ) ) {
            ( { "mode": baseMode } = await fs.promises.stat( filePath ) );

            baseMode = baseMode & 0o777;
        }

        mode = calculateMode( mode, baseMode );
    }

    return fs.promises.chmod( filePath, mode );
}

export function chmodSync ( filePath, mode ) {
    if ( typeof mode === "string" ) {
        let baseMode;

        if ( isBaseModeRequired( mode ) ) {
            ( { "mode": baseMode } = fs.statSync( filePath ) );

            baseMode = baseMode & 0o777;
        }

        mode = calculateMode( mode, baseMode );
    }

    return fs.chmodSync( filePath, mode );
}

export async function pathExists ( filePath ) {
    return fs.promises
        .access( filePath )
        .then( () => true )
        .catch( e => {

            // file not found, or one of the parents is not a directory
            if ( e.code === "ENOENT" || e.code === "ENOTDIR" ) {
                return false;
            }
            else {
                throw e;
            }
        } );
}

export function pathExistsSync ( filePath ) {
    return fs.existsSync( filePath );
}

export async function sliceFile ( filePath, { range } = {} ) {
    if ( range ) {
        const stat = await fs.promises.stat( filePath );
        if ( !stat.isFile() ) throw new Error( "Path is not a file" );

        range = Range.new( range ).createRange( {
            "contentLength": stat.size,
        } );

        if ( range.length === 0 ) {
            return Buffer.from( "" );
        }
        else {
            let buffer = Buffer.alloc( range.length );

            const fh = await fs.promises.open( filePath );

            try {
                const { bytesRead } = await fh.read( buffer, 0, range.length, range.start );

                if ( bytesRead < buffer.length ) {
                    buffer = buffer.subarray( 0, bytesRead );
                }
            }
            finally {
                await fh.close();
            }

            return buffer;
        }
    }
    else {
        return fs.promises.readFile( filePath );
    }
}

export function sliceFileSync ( filePath, { range } = {} ) {
    if ( range ) {
        const stat = fs.statSync( filePath );
        if ( !stat.isFile() ) throw new Error( "Path is not a file" );

        range = Range.new( range ).createRange( {
            "contentLength": stat.size,
        } );

        if ( range.length === 0 ) {
            return Buffer.from( "" );
        }
        else {
            let buffer = Buffer.alloc( range.length );

            const fd = fs.openSync( filePath );

            try {
                const bytesRead = fs.readSync( fd, buffer, 0, range.length, range.start );

                if ( bytesRead < buffer.length ) {
                    buffer = buffer.subarray( 0, bytesRead );
                }
            }
            finally {
                fs.closeSync( fd );
            }

            return buffer;
        }
    }
    else {
        return fs.readFileSync( filePath );
    }
}

export async function rmEmptyDir ( filePath ) {
    let files;

    try {
        files = await fs.promises.readdir( filePath );
    }
    catch ( e ) {

        // path is not exists
        if ( e.code === "ENOENT" ) {
            return;
        }

        // path is not a directory
        // else if ( e.code === "ENOTDIR" ) {
        //     return;
        // }

        throw e;
    }

    // directory is not empty
    if ( files?.length ) return;

    return fs.promises.rmdir( filePath );
}

export async function rmDirEntries ( filePath, { force = false, recursive = false, maxRetries = 0, retryDelay = 100 } = {} ) {
    let files;

    try {
        files = await fs.promises.readdir( filePath );
    }
    catch ( e ) {
        if ( force ) {

            // path not exists
            if ( e.code === "ENOENT" ) {
                return;
            }

            // path is not a directory
            else if ( e.code === "ENOTDIR" ) {
                return;
            }
        }

        throw e;
    }

    // directory is empty
    if ( !files?.length ) return;

    const results = await Promise.allSettled(
        files.map( file => {
            return fs.promises.rm( path.join( filePath, file ), {
                force,
                recursive,
                maxRetries,
                retryDelay,
            } );
        } )
    );

    const errors = results.filter( result => result.status === "rejected" ).map( result => result.reason );

    if ( errors.length === 1 ) {
        throw errors[ 0 ];
    }
    else if ( errors.length > 1 ) {
        throw new AggregateError( errors, `Unable to remove ${ errors.length } entries from "${ filePath }"` );
    }
}

export function sanitizeFilename ( filename, { windows = true, replacement, unicode = true } = {} ) {
    replacement ??= REPLACEMENT;

    if ( /^\.+$/v.test( filename ) ) {
        return filename.replaceAll( ".", replacement );
    }

    if ( windows ) {
        if ( /^(?:con|prn|aux|nul|com\d|lpt\d)(?:\..*)?$/iv.test( filename ) ) {
            filename = replacement + filename;
        }

        filename = filename.replace( /[ .]$/v, replacement );
    }

    if ( unicode ) {
        filename = filename.replaceAll( /["*\/:<>?\\\|]/gv, char => String.fromCodePoint( char.codePointAt( 0 ) + 0xFEE0 ) );
    }

    filename = filename.replaceAll( /[\u{0}-\u{1F}"*\/:<>?\\\|\u{80}-\u{9F}]/gv, replacement ).replace( /^ /v, replacement );

    return filename;
}

export function isValidPath ( filePath ) {

    // colon is allowed only as a windows drive letter prefix: "C:/dir", "C:file"
    // everywhere else it is reserved on windows (alternate data streams, device namespace)
    return !/["*:<>?\\\|]/v.test( filePath.replace( /^[a-z]:/iv, "" ) );
}

export async function glob ( patterns, options ) {
    return new Glob( options ).find( patterns );
}

export function globSync ( patterns, options ) {
    return new GlobSync( options ).find( patterns );
}

export async function checkFsCaseSensitive () {
    if ( FS_IS_CASE_SENSITIVE == null ) {
        FS_IS_CASE_SENSITIVE = !( await pathExists( createCaseSensitivePath() ) );
    }

    return FS_IS_CASE_SENSITIVE;
}

export function checkFsCaseSensitiveSync () {
    if ( FS_IS_CASE_SENSITIVE == null ) {
        FS_IS_CASE_SENSITIVE = !pathExistsSync( createCaseSensitivePath() );
    }

    return FS_IS_CASE_SENSITIVE;
}

export async function writeFileAtomic ( file, data, options ) {
    if ( typeof options === "string" ) {
        options = { "encoding": options };
    }

    const { flag = "w", signal } = options || {},
        { exclusive, keepContent, create } = parseWriteFlag( flag ),
        tmpFile = path.join( path.dirname( file ), `.${ path.basename( file ) }.${ crypto.randomUUID() }.tmp` );

    try {

        // "a" and "r+" flags modify the existing content, so start from a copy of the target file
        if ( keepContent && !exclusive ) {
            try {
                await fs.promises.copyFile( file, tmpFile );
            }
            catch ( e ) {
                if ( e.code !== "ENOENT" || !create ) throw e;
            }
        }

        await fs.promises.writeFile( tmpFile, data, {
            ...options,
            flag,
        } );

        // do not replace the target file, if aborted after the data was written
        signal?.throwIfAborted();

        // link fails with EEXIST if the target file exists, rename would silently overwrite it
        if ( exclusive ) {
            await fs.promises.link( tmpFile, file );
        }
        else {
            await fs.promises.rename( tmpFile, file );
        }
    }
    finally {
        fs.promises.rm( tmpFile, {
            "recursive": true,
            "force": true,
        } );
    }
}

// private
function isFullMode ( mode ) {
    return mode.length === 9 && !mode.includes( " " );
}

function isBaseModeRequired ( mode ) {
    if ( isFullMode( mode ) ) {
        return mode.includes( "?" );
    }
    else {
        return true;
    }
}

function parseWriteFlag ( flag ) {
    if ( typeof flag === "number" ) {
        const { O_CREAT, O_EXCL, O_TRUNC } = fs.constants;

        return {
            "exclusive": Boolean( flag & O_CREAT && flag & O_EXCL ),
            "keepContent": !( flag & O_TRUNC ),
            "create": Boolean( flag & O_CREAT ),
        };
    }

    return {
        "exclusive": flag.includes( "x" ),
        "keepContent": /^[ar]/v.test( flag ),
        "create": !flag.startsWith( "r" ),
    };
}

function createCaseSensitivePath () {
    const dirname = path.dirname( process.execPath );

    let basename = path.basename( process.execPath );

    if ( /[a-z]/v.test( basename ) ) {
        basename = basename.toUpperCase();
    }
    else if ( /[A-Z]/v.test( basename ) ) {
        basename = basename.toLowerCase();
    }
    else {
        throw new Error( "Unable to create case-sensitive path" );
    }

    return path.join( dirname, basename );
}
