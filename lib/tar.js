import fs from "node:fs";
import path from "node:path";
import stream from "node:stream";
import * as tar from "tar";
import { glob } from "#lib/fs";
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
export { ReadEntry, WriteEntry } from "tar";

export async function createTar ( input, options = {} ) {
    const prepared = prepareCreateOptions( input, options );

    return tar.create( prepared.options, await resolveEntries( input, options.patterns, prepared.globOptions ) );
}

export async function extractTar ( input, options = {} ) {
    if ( options.output ) {
        return tar.extract( prepareExtractOptions( input, options ) );
    }
    else {
        return createTarEntries( input, options );
    }
}

export async function listTar ( input, options = {} ) {
    return tar.list( prepareListOptions( input, options ) );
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

function prepareExtractOptions ( input, { output, strip, filter, patterns, onEntry, transform, keep = false, newer = false, unlink = false, preserveMtime = true, preserveOwner, uid, gid, forceChown, chmod, processUmask, umask, directoryMode, fileMode, preserveAbsolutePaths = false, maxDepth, jobs, maxReadSize, maxMetaEntrySize, maxDecompressionRatio, processUid, processGid, strict = false, onwarn, platform } ) {
    const options = {

        // output
        "cwd": output,
        "filter": createFilter( filter, patterns ),
        strip,
        onEntry, // async ( readEntry )
        transform, // ( entry ) => TransformStream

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
        jobs,
        maxReadSize,
        maxMetaEntrySize,
        maxDecompressionRatio,

        strict,
        onwarn, // ( code, message, data )
        platform,
    };

    setInput( options, input );

    return options;
}

function prepareListOptions ( input, { filter, patterns, onEntry, maxReadSize, maxMetaEntrySize, maxDecompressionRatio, strict = false, onwarn, platform } ) {
    const options = {
        "filter": createFilter( filter, patterns ), // ( path, entry )
        onEntry, // async ( readEntry )
        maxReadSize,
        maxMetaEntrySize,
        maxDecompressionRatio,
        strict,
        onwarn, // ( code, message, data )
        platform,
    };

    setInput( options, input );

    return options;
}

// the compression format is detected by the reader
function setInput ( options, input ) {
    if ( typeof input === "string" ) {
        options.file = input;
    }
    else {
        options.input = normalizeInput( input );
    }
}

// tar does not accept node streams
function normalizeInput ( input ) {
    return input instanceof stream.Readable
        ? stream.Readable.toWeb( input )
        : input;
}

async function createTarEntries ( input, options ) {
    const entriesOptions = prepareEntriesOptions( options );

    if ( typeof input === "string" ) {
        input = await fs.openAsBlob( input );
    }
    else {
        input = normalizeInput( input );
    }

    return tar.entries( input, entriesOptions );
}

function prepareEntriesOptions ( { filter, patterns, maxMetaEntrySize, maxDecompressionRatio, strict = false, onwarn, platform } = {} ) {
    return {
        "filter": createFilter( filter, patterns ), // ( path, entry )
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
        return [ await createTarEntries( input ) ];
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
