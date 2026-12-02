import fs from "node:fs";
import path from "node:path";
import stream from "node:stream";
import * as tar from "tar";
import { glob } from "#lib/fs";
import GlobPatterns from "#lib/glob/patterns";

const DEFAULT_COMPRESSION = "gzip",
    COMPRESSIONS = new Set( [ "gzip", "brotli", "zstd" ] ),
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

export async function createTar ( input, { output, mode, filter, patterns, globOptions = {}, onWriteEntry, compression, portable = true, prefix, preserveSymlinks = false, preserveAbsolutePaths = false, pax = true, mtime, strict = false, onwarn, maxReadSize, jobs, platform } = {} ) {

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
            const detected = ( typeof output === "string"
                ? EXTNAME_COMPRESSION[ path.extname( output ).toLowerCase() ]
                : null ) || DEFAULT_COMPRESSION;

            options[ detected ] = true;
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

    let entries;

    // cwd or path to tar
    if ( typeof input === "string" ) {
        if ( input.startsWith( "@" ) ) {
            entries = [ input ];
        }
        else {
            entries = await glob( patterns || "**", globOptions );
        }
    }

    // tar data
    else if ( input instanceof ReadableStream || input instanceof stream.Readable || input instanceof Blob || input instanceof Uint8Array || input instanceof ArrayBuffer ) {
        entries = [ await createTarEntries( input ) ];
    }

    // array
    else if ( Array.isArray( input ) ) {
        entries = input;
    }

    // iterable
    else {
        entries = [ input ];
    }

    return tar.create( options, entries );
}

export async function extractTar ( input, { output, strip, filter, patterns, onEntry, transform, keep = false, newer = false, unlink = false, preserveMtime = true, preserveOwner, uid, gid, forceChown, chmod, processUmask, umask, directoryMode, fileMode, preserveAbsolutePaths = false, maxDepth, jobs, maxReadSize, maxMetaEntrySize, maxDecompressionRatio, processUid, processGid, strict = false, onwarn, platform } = {} ) {
    if ( output ) {
        const extractOptions = {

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

        if ( typeof input === "string" ) {
            extractOptions.file = input;
        }
        else {
            extractOptions.input = normalizeInput( input );
        }

        return tar.extract( extractOptions );
    }
    else {
        return createTarEntries( input, { filter, patterns, maxMetaEntrySize, maxDecompressionRatio, strict, onwarn, platform } );
    }
}

// private
async function createTarEntries ( input, { filter, patterns, maxMetaEntrySize, maxDecompressionRatio, strict = false, onwarn, platform } = {} ) {
    const options = {
        "filter": createFilter( filter, patterns ), // ( path, entry )
        maxMetaEntrySize,
        maxDecompressionRatio,
        strict,
        onwarn, // ( code, message, data )
        platform,
    };

    if ( typeof input === "string" ) {
        input = await fs.openAsBlob( input );
    }
    else {
        input = normalizeInput( input );
    }

    return tar.entries( input, options );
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

function normalizeInput ( input ) {
    return input instanceof stream.Readable
        ? stream.Readable.toWeb( input )
        : input;
}
