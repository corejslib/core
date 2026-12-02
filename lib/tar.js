import fs from "node:fs";
import path from "node:path";
import stream from "node:stream";
import * as tar from "tar";
import { glob, globSync } from "#lib/fs";
import GlobPatterns from "#lib/glob/patterns";

const COMPRESSIONS = new Set( [ "gzip", "brotli", "zstd" ] ),
    EXTNAME_COMPRESSION = {
        ".gz": "gzip",
        ".tgz": "gzip",
        ".br": "brotli",
        ".tbr": "brotli",
        ".zst": "zstd",
        ".tzst": "zstd",
    };

// public
export { ReadEntry, ReadEntrySync, WriteEntry } from "tar";

export async function createTar ( input, options = {} ) {
    const prepared = prepareCreateOptions( input, options );

    return tar.create( prepared.options, await resolveEntries( input, options.patterns, prepared.globOptions ) );
}

export function createTarSync ( input, options = {} ) {
    const prepared = prepareCreateOptions( input, options );

    return tar.createSync( prepared.options, resolveEntriesSync( input, options.patterns, prepared.globOptions ) );
}

export async function extractTar ( input, options = {} ) {
    if ( options.output ) {
        return tar.extract( prepareExtractOptions( input, options, false ) );
    }
    else {
        return createTarEntries( input, options );
    }
}

export function extractTarSync ( input, options = {} ) {
    if ( options.output ) {
        return tar.extractSync( prepareExtractOptions( input, options, true ) );
    }
    else {
        return createTarEntriesSync( input, options );
    }
}

export async function listTar ( input, options = {} ) {
    return tar.list( prepareListOptions( input, options, false ) );
}

export function listTarSync ( input, options = {} ) {
    return tar.listSync( prepareListOptions( input, options, true ) );
}

// private
function prepareCreateOptions ( input, { output, mode, filter, patterns, globOptions = {}, onWriteEntry, compression, portable = true, prefix, preserveSymlinks = false, preserveAbsolutePaths = false, pax = true, mtime, strict = false, onwarn, maxReadSize, jobs, platform } ) {

    // directory: patterns are already applied by glob
    const isDirectory = typeof input === "string" && !input.startsWith( "@" ),
        options = {

            // output
            "file": output,
            mode,

            // input
            "filter": createFilter( filter, isDirectory
                ? null
                : patterns ), // ( path, stat )
            onWriteEntry, // ( writeEntry )

            // entries
            portable,
            prefix,
            "follow": !preserveSymlinks,
            "preservePaths": preserveAbsolutePaths,
            "noPax": !pax,
            "noDirRecurse": true,

            strict,
            onwarn, // ( code, message )
            maxReadSize,
            jobs,
            platform,
        };

    if ( compression ) {
        if ( compression === true ) {
            options.gzip = true;
        }
        else if ( COMPRESSIONS.has( compression ) ) {
            options[ compression ] = true;
        }
        else {
            throw new Error( "Compression is not valid" );
        }
    }
    else if ( compression == null && typeof output === "string" ) {
        const detected = EXTNAME_COMPRESSION[ path.extname( output ).toLowerCase() ];

        if ( detected ) {
            options[ detected ] = true;
        }
    }

    // mtime
    if ( mtime != null ) {
        if ( mtime === false ) {
            options.noMtime = true;
        }
        else if ( mtime instanceof Temporal.Instant ) {
            // eslint-disable-next-line unicorn/prefer-temporal
            options.mtime = new Date( mtime.epochMilliseconds );
        }
        else {
            throw new Error( "mtime is not valid" );
        }
    }

    globOptions = { ...globOptions };

    if ( typeof input === "string" ) {
        if ( input.startsWith( "@" ) ) {
            options.cwd = process.cwd();
        }
        else {
            options.cwd = input;
        }

        globOptions.cwd = options.cwd;
    }

    return {
        options,
        globOptions,
    };
}

function prepareExtractOptions ( input, { file, output, strip, filter, patterns, onEntry, transform, keep = false, newer = false, unlink = false, preserveMtime = true, preserveOwner, uid, gid, forceChown, chmod, processUmask, umask, directoryMode, fileMode, preserveAbsolutePaths = false, maxDepth, jobs, maxReadSize, maxMetaEntrySize, maxDecompressionRatio, processUid, processGid, strict = false, onwarn, platform }, sync ) {
    const options = {

        // output
        "cwd": output,
        "filter": createFilter( filter, patterns ),
        strip,
        onEntry, // ( readEntry )
        transform, // ( entry )

        // overwriting
        keep,
        newer,
        unlink,

        // metadata
        "noMtime": !preserveMtime,
        preserveOwner,
        uid,
        gid,
        forceChown,
        chmod,
        processUmask,
        umask,
        "dmode": directoryMode,
        "fmode": fileMode,
        processUid,
        processGid,

        // security
        "preservePaths": preserveAbsolutePaths,
        maxDepth,

        // reader
        jobs, // async only
        maxReadSize,
        maxMetaEntrySize,
        maxDecompressionRatio,

        strict,
        onwarn, // ( code, message, data )
        platform,
    };

    setInput( options, input, file, sync );

    return options;
}

function prepareListOptions ( input, { file, filter, patterns, onEntry, maxReadSize, maxMetaEntrySize, maxDecompressionRatio, strict = false, onwarn, platform }, sync ) {
    const options = {
        "filter": createFilter( filter, patterns ), // ( path, entry )
        onEntry, // ( readEntry )
        maxReadSize,
        maxMetaEntrySize,
        maxDecompressionRatio,
        strict,
        onwarn, // ( code, message, data )
        platform,
    };

    setInput( options, input, file, sync );

    return options;
}

// input: path to archive or archive data; file: name of the archive, used for format detection
function setInput ( options, input, file, sync ) {
    if ( typeof input === "string" ) {
        options.file = input;
    }
    else {
        if ( sync && isAsyncInput( input ) ) {
            throw new TypeError( "Stream input is not supported in sync mode" );
        }

        options.input = input;
        options.file = file;
    }
}

function createTarEntries ( input, options ) {
    const entriesOptions = prepareEntriesOptions( options );

    // the name is needed to detect brotli
    if ( typeof input === "string" ) {
        entriesOptions.file ??= input;

        input = fs.createReadStream( input );
    }

    return tar.entries( input, entriesOptions );
}

function createTarEntriesSync ( input, options ) {
    const entriesOptions = prepareEntriesOptions( options );

    if ( typeof input === "string" ) {
        entriesOptions.file ??= input;

        input = fs.readFileSync( input );
    }
    else if ( isAsyncInput( input ) ) {
        throw new TypeError( "Stream input is not supported in sync mode" );
    }

    return tar.entriesSync( input, entriesOptions );
}

function prepareEntriesOptions ( { filter, patterns, file, maxMetaEntrySize, maxDecompressionRatio, strict = false, onwarn, platform } = {} ) {
    return {
        "filter": createFilter( filter, patterns ), // ( path, entry )
        file,
        maxMetaEntrySize,
        maxDecompressionRatio,
        strict,
        onwarn, // ( code, message, data )
        platform,
    };
}

function createFilter ( filter, patterns ) {
    if ( patterns ) {
        const globPatterns = new GlobPatterns().add( patterns );

        const patternsFilter = ( entryPath, entry ) => {
            if ( !globPatterns.test( entryPath ) ) {
                return false;
            }
            else if ( filter ) {
                return filter( entryPath, entry );
            }
            else {
                return true;
            }
        };

        return patternsFilter;
    }
    else {
        return filter;
    }
}

function isStream ( input ) {
    return input instanceof ReadableStream || input instanceof stream.Readable;
}

function isAsyncInput ( input ) {
    return isStream( input ) || input instanceof Blob || typeof input?.[ Symbol.asyncIterator ] === "function";
}

// bytes of a tar archive, not a list of entries
function isArchiveData ( input ) {
    return isStream( input ) || input instanceof Blob || input instanceof Uint8Array || input instanceof ArrayBuffer;
}

async function resolveEntries ( input, patterns, globOptions ) {

    // cwd or path to tar
    if ( typeof input === "string" ) {
        if ( input.startsWith( "@" ) ) {
            return [ input ];
        }
        else {
            return glob( patterns || "**", globOptions );
        }
    }

    // tar data
    else if ( isArchiveData( input ) ) {
        return [ createTarEntries( input ) ];
    }

    // array
    else if ( Array.isArray( input ) ) {
        return input;
    }

    // iterable
    else {
        return [ input ];
    }
}

function resolveEntriesSync ( input, patterns, globOptions ) {

    // cwd or path to tar
    if ( typeof input === "string" ) {
        if ( input.startsWith( "@" ) ) {
            return [ input ];
        }
        else {
            return globSync( patterns || "**", globOptions );
        }
    }

    // tar data
    else if ( isArchiveData( input ) ) {
        return [ createTarEntriesSync( input ) ];
    }

    // array
    else if ( Array.isArray( input ) ) {
        return input;
    }

    // iterable
    else {
        return [ input ];
    }
}
