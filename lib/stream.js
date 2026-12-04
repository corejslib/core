import fs from "node:fs";
import stream from "node:stream";
import Blob from "#lib/blob";
import env from "#lib/env";
import IpAddress from "#lib/ip/address";

export default stream;
export * from "node:stream";

var TmpFile;

const DEFAULT_EOL = Buffer.from( "\n" ),
    HTTP_HEADERS_EOL = Buffer.from( "\r\n\r\n" ),
    DEFAULT_HTTP_HEADERS_MAX_LENGTH = 16_384,
    PROXY_PROTOCOL_V1_SIGNATURE = Buffer.from( "PROXY " ),
    PROXY_PROTOCOL_V1_MAX_LENGTH = 107,
    PROXY_PROTOCOL_PORT_REGEXP = /^\d{1,5}$/v,
    PROXY_PROTOCOL_V2_SIGNATURE = Buffer.from( [ 0x0D, 0x0A, 0x0D, 0x0A, 0x00, 0x0D, 0x0A, 0x51, 0x55, 0x49, 0x54, 0x0A ] ),
    PROXY_PROTOCOL_V2_MAX_LENGTH = 1024;

// patch stream.Stream
Object.defineProperties( stream.Stream.prototype, {

    // public
    [ Symbol.for( "nodejs.util.inspect.custom" ) ]: {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        value ( depth, options, inspect ) {
            const spec = {};

            var name;

            if ( this instanceof stream.PassThrough ) {
                name = this.constructor.name + " (stream.PassThrough)";
            }
            else if ( this instanceof stream.Transform ) {
                name = this.constructor.name + " (stream.Transform)";
            }
            else if ( this instanceof stream.Duplex ) {
                name = this.constructor.name + " (stream.Duplex)";
            }
            else if ( this instanceof stream.Readable ) {
                name = this.constructor.name + " (stream.Readable)";
            }
            else if ( this instanceof stream.Writable ) {
                name = this.constructor.name + " (stream.Writable)";
            }
            else {
                name = this.constructor.name + " (stream.Stream)";
            }

            return name + ": " + inspect( spec, options );
        },
    },
} );

// patch stream.Readable
Object.defineProperties( stream.Readable.prototype, {

    // public
    "arrayBuffer": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { maxLength } = {} ) {
            const buffer = await this.buffer( { maxLength } );

            if ( !buffer ) return;

            return buffer.buffer.slice( buffer.byteOffset, buffer.byteOffset + buffer.byteLength );
        },
    },

    "blob": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { maxLength, type } = {} ) {
            const buffer = await this.buffer( { maxLength } );

            if ( !buffer ) return;

            return new Blob( [ buffer ], {
                type,
            } );
        },
    },

    "buffer": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { maxLength } = {} ) {

            // stream is destroyed
            if ( this.destroyed ) {
                return;
            }
            else {
                let length = 0;
                const buffers = [];

                for await ( let buffer of this ) {
                    if ( !Buffer.isBuffer( buffer ) ) buffer = Buffer.from( buffer );

                    length += buffer.length;

                    // max length
                    if ( maxLength && length > maxLength ) {
                        return;
                    }
                    else {
                        buffers.push( buffer );
                    }
                }

                return Buffer.concat( buffers );
            }
        },
    },

    "bytes": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { maxLength } = {} ) {
            const buffer = await this.buffer( { maxLength } );

            if ( !buffer ) return;

            return new Uint8Array( buffer.buffer, buffer.byteOffset, buffer.byteLength );
        },
    },

    "json": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { maxLength } = {} ) {
            const buffer = await this.buffer( { maxLength } );

            if ( !buffer ) return;

            if ( !buffer.length ) return;

            try {
                return JSON.parse( buffer );
            }
            catch ( e ) {
                if ( env.isDevelopment ) {
                    console.log( "Invalid JSON:\n", buffer );
                }

                throw e;
            }
        },
    },

    "text": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { maxLength, encoding } = {} ) {
            const buffer = await this.buffer( { maxLength } );

            if ( !buffer ) return;

            return buffer.toString( encoding );
        },
    },

    "consume": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value () {

            // stream is destroyed
            if ( this.destroyed ) return;

            return new Promise( resolve => {
                this.once( "close", resolve );

                this.resume();
            } );
        },
    },

    "toTmpFile": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { maxLength, ...tmpFileOptions } = {} ) {

            // import TmpFile
            if ( !TmpFile ) {
                ( { TmpFile } = await import( "#lib/tmp" ) );
            }

            // stream is destroyed
            if ( this.destroyed ) {
                return;
            }

            const tmpFile = TmpFile.new( tmpFileOptions ),
                tmpFileStream = fs.createWriteStream( tmpFile.path );

            let maxLengthError;

            if ( maxLength ) {
                let length = 0;

                this.on( "data", data => {
                    if ( !Buffer.isBuffer( data ) ) data = Buffer.from( data );

                    length += data.length;

                    if ( length > maxLength ) {
                        maxLengthError = true;

                        tmpFileStream.destroy( new Error( "Length limit" ) );
                    }
                } );
            }

            try {
                await stream.promises.pipeline( this, tmpFileStream );

                return tmpFile;
            }
            catch ( e ) {
                this.destroy();

                tmpFile.destroy();

                if ( maxLengthError ) {
                    return;
                }
                else {
                    throw e;
                }
            }
        },
    },

    "readChunk": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( chunkLength, { encoding } = {} ) {

            // stream is destroyed or ended, no more data can be read
            if ( this.destroyed || this.readableEnded ) return;

            if ( !( chunkLength > 0 ) ) return;

            // chunk is already buffered
            if ( this.readableLength >= chunkLength ) {
                return encoding
                    ? this.read( chunkLength ).toString( encoding )
                    : this.read( chunkLength );
            }

            return new Promise( ( resolve, reject ) => {
                var error,
                    readable,
                    buffers = [],
                    totalLength = 0;

                const done = ( e, buffer ) => {
                    this.off( "error", error );
                    this.off( "readable", readable );

                    if ( e ) {
                        reject( e );
                    }
                    else if ( buffer ) {
                        resolve( encoding
                            ? buffer.toString( encoding )
                            : buffer );
                    }
                    else {
                        this.destroy();

                        resolve();
                    }
                };

                error = e => done( e );

                readable = () => {
                    var size = chunkLength - totalLength;

                    if ( this.readableLength && this.readableLength < size ) {
                        size = this.readableLength;
                    }

                    var chunk = this.read( size );

                    if ( chunk ) {
                        if ( !Buffer.isBuffer( chunk ) ) chunk = Buffer.from( chunk );

                        buffers.push( chunk );
                        totalLength += chunk.length;

                        if ( totalLength >= chunkLength ) {
                            const buffer = Buffer.concat( buffers );

                            if ( totalLength === chunkLength ) {
                                done( null, buffer );
                            }
                            else {
                                this.unshift( buffer.subarray( chunkLength ) );

                                done( null, buffer.subarray( 0, chunkLength ) );
                            }
                        }
                    }

                    // eof
                    else {
                        done();
                    }
                };

                // set events listeners
                this.once( "error", error );
                this.on( "readable", readable );
            } );
        },
    },

    "readLine": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { eol, maxLength, encoding, lastEolRequired = true } = {} ) {

            // stream is destroyed or ended, no more data can be read
            if ( this.destroyed || this.readableEnded ) return;

            eol = eol == null
                ? DEFAULT_EOL
                : Buffer.isBuffer( eol )
                    ? eol
                    : Buffer.from( eol, encoding );

            return new Promise( ( resolve, reject ) => {
                var error, readable, buffer;

                const done = ( e, buffer ) => {
                    this.off( "error", error );
                    this.off( "readable", readable );

                    if ( e ) {
                        reject( e );
                    }
                    else if ( buffer ) {
                        resolve( encoding
                            ? buffer.toString( encoding )
                            : buffer );
                    }
                    else {
                        this.destroy();

                        resolve();
                    }
                };

                error = e => done( e );

                readable = () => {
                    var size;

                    if ( maxLength ) {
                        size = maxLength + eol.length;

                        if ( buffer ) {
                            size -= buffer.length;
                        }

                        if ( this.readableLength && this.readableLength < size ) {
                            size = this.readableLength;
                        }
                    }

                    var chunk = this.read( size );

                    if ( chunk ) {
                        if ( !Buffer.isBuffer( chunk ) ) chunk = Buffer.from( chunk );

                        let start;

                        if ( buffer ) {
                            start = Math.max( 0, buffer.length - eol.length );

                            buffer = Buffer.concat( [ buffer, chunk ] );
                        }
                        else {
                            start = 0;

                            buffer = chunk;
                        }

                        const idx = buffer.indexOf( eol, start );

                        // found
                        if ( idx > -1 ) {
                            const line = buffer.subarray( 0, idx );

                            // max. length
                            if ( maxLength && line.length > maxLength ) {
                                done();
                            }
                            else {
                                buffer = buffer.subarray( idx + eol.length );

                                if ( buffer.length ) {
                                    this.unshift( buffer );
                                }

                                done( null, line );
                            }
                        }

                        // not found
                        else {

                            // max. length
                            if ( maxLength && buffer.length >= maxLength + eol.length ) {
                                done();
                            }
                        }
                    }

                    // eof
                    else {
                        if ( !lastEolRequired && buffer ) {
                            this.destroy();

                            done( null, buffer );
                        }
                        else {
                            done();
                        }
                    }
                };

                // set events listeners
                this.once( "error", error );
                this.on( "readable", readable );
            } );
        },
    },

    "readHttpHeaders": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value ( { maxLength } = {} ) {
            return this.readLine( {
                "eol": HTTP_HEADERS_EOL,
                "maxLength": maxLength || DEFAULT_HTTP_HEADERS_MAX_LENGTH,
                "encoding": "latin1",
            } );
        },
    },

    "readProxyProtocol": {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        async value () {
            const signature = await this.readChunk( 6 );

            // eof
            if ( !signature ) return;

            // proxy protocol is not used, return data back to the stream
            if ( !signature.equals( PROXY_PROTOCOL_V1_SIGNATURE ) && !signature.equals( PROXY_PROTOCOL_V2_SIGNATURE.subarray( 0, 6 ) ) ) {
                this.unshift( signature );

                return null;
            }

            // proxy protocol v2 tlvs, always empty for v1
            const tlvs = [];

            // null - use real connection addresses
            let remoteAddress = null,
                remotePort = null,
                localAddress = null,
                localPort = null;

            // proxy protocol v1
            if ( signature.equals( PROXY_PROTOCOL_V1_SIGNATURE ) ) {
                const header = await this.readLine( {
                    "eol": "\r\n",
                    "encoding": "latin1",
                    "maxLength": PROXY_PROTOCOL_V1_MAX_LENGTH - PROXY_PROTOCOL_V1_SIGNATURE.length - 2,
                } );

                // eof or max. length
                if ( header == null ) return;

                const [ protocol, remote, local, remotePortString, localPortString, ...rest ] = header.split( " " );

                // UNKNOWN - use real connection addresses
                if ( protocol !== "UNKNOWN" ) {
                    if ( ( protocol !== "TCP4" && protocol !== "TCP6" ) || rest.length || !PROXY_PROTOCOL_PORT_REGEXP.test( remotePortString ) || !PROXY_PROTOCOL_PORT_REGEXP.test( localPortString ) ) {
                        this.destroy();

                        return;
                    }

                    remotePort = Number( remotePortString );
                    localPort = Number( localPortString );

                    if ( remotePort > 65_535 || localPort > 65_535 ) {
                        this.destroy();

                        return;
                    }

                    try {
                        remoteAddress = new IpAddress( remote );
                        localAddress = new IpAddress( local );
                    }
                    catch {
                        this.destroy();

                        return;
                    }

                    // address family must match the protocol
                    const family = protocol === "TCP4"
                        ? 4
                        : 6;

                    if ( remoteAddress.family !== family || localAddress.family !== family ) {
                        this.destroy();

                        return;
                    }
                }
            }

            // proxy protocol v2
            else {

                // 6 remaining signature bytes + ver_cmd + fam + len
                const header = await this.readChunk( 10 );

                // eof
                if ( !header ) return;

                const version = header[ 6 ] >> 4,
                    command = header[ 6 ] & 0x0F,
                    addressFamily = header[ 7 ] >> 4,
                    transport = header[ 7 ] & 0x0F,
                    length = header.readUInt16BE( 8 );

                // invalid header
                if ( !header.subarray( 0, 6 ).equals( PROXY_PROTOCOL_V2_SIGNATURE.subarray( 6 ) ) || version !== 2 || command > 1 || length > PROXY_PROTOCOL_V2_MAX_LENGTH ) {
                    this.destroy();

                    return;
                }

                // read address block and tlvs
                const data = length
                    ? await this.readChunk( length )
                    : Buffer.alloc( 0 );

                // eof
                if ( !data ) return;

                // address block length, undefined - unknown address family
                const addressesLength = [ 0, 12, 36, 216 ][ addressFamily ];

                // PROXY command with unknown address family or too short address block
                if ( command === 1 && ( addressesLength == null || data.length < addressesLength ) ) {
                    this.destroy();

                    return;
                }

                // 0x0 - LOCAL (health check, etc.), 0x1 - PROXY
                // only TCP (0x1) is supported, UNSPEC and DGRAM - use real connection addresses
                if ( command === 1 && transport === 1 ) {
                    try {

                        // AF_INET
                        if ( addressFamily === 1 ) {
                            remoteAddress = new IpAddress( data.subarray( 0, 4 ).join( "." ) );
                            localAddress = new IpAddress( data.subarray( 4, 8 ).join( "." ) );
                            remotePort = data.readUInt16BE( 8 );
                            localPort = data.readUInt16BE( 10 );
                        }

                        // AF_INET6
                        else if ( addressFamily === 2 ) {
                            const groups = Array.from( { "length": 16 }, ( value, n ) => data.readUInt16BE( n * 2 ).toString( 16 ) );

                            remoteAddress = new IpAddress( groups.slice( 0, 8 ).join( ":" ) );
                            localAddress = new IpAddress( groups.slice( 8 ).join( ":" ) );
                            remotePort = data.readUInt16BE( 32 );
                            localPort = data.readUInt16BE( 34 );
                        }
                    }
                    catch {
                        this.destroy();

                        return;
                    }
                }

                // tlvs follow the address block, any command can have them
                // unknown address family (LOCAL only) - tlvs can't be located
                if ( addressesLength != null ) {
                    let offset = addressesLength;

                    while ( offset < data.length ) {

                        // type (1 byte) + length (2 bytes)
                        if ( offset + 3 > data.length ) {
                            this.destroy();

                            return;
                        }

                        const type = data[ offset ],
                            valueLength = data.readUInt16BE( offset + 1 );

                        offset += 3;

                        // truncated value
                        if ( offset + valueLength > data.length ) {
                            this.destroy();

                            return;
                        }

                        tlvs.push( { "type": type, "value": data.subarray( offset, offset + valueLength ) } );

                        offset += valueLength;
                    }
                }
            }

            return {
                remoteAddress,
                remotePort,
                localAddress,
                localPort,
                tlvs,
            };
        },
    },
} );
