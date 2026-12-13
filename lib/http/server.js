import "#lib/result";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as certificates from "#lib/certificates";
import externalResources from "#lib/external-resources";
import File from "#lib/file";
import { chmod } from "#lib/fs";
import Headers from "#lib/http/headers";
import Request from "#lib/http/server/request";
import WebSocketConnection from "#lib/http/server/websocket-connection";
import Message from "#lib/message";
import LifecycleManager from "#lib/threads/lifecycle-manager";
import { require } from "#lib/utils";

const resource = await externalResources
    .add(
        {
            "id": "corejslib/core/resources/uws",
            "node": true,
            "caller": import.meta.url,
        },
        {
            "autoUpdate": false,
            "location": "package",
        }
    )
    .check();

const uws = require( resource.getResourcePath( "uws.node" ) );

const WEBSOCKET_COMPRESSIONS = new Set( [

        //
        "DISABLED",

        "SHARED_COMPRESSOR",
        "SHARED_DECOMPRESSOR",

        "DEDICATED_COMPRESSOR_3KB",
        "DEDICATED_COMPRESSOR_4KB",
        "DEDICATED_COMPRESSOR_8KB",
        "DEDICATED_COMPRESSOR_16KB",
        "DEDICATED_COMPRESSOR_32KB",
        "DEDICATED_COMPRESSOR_64KB",
        "DEDICATED_COMPRESSOR_128KB",
        "DEDICATED_COMPRESSOR_256KB",

        "DEDICATED_DECOMPRESSOR",
        "DEDICATED_DECOMPRESSOR_512B",
        "DEDICATED_DECOMPRESSOR_1KB",
        "DEDICATED_DECOMPRESSOR_2KB",
        "DEDICATED_DECOMPRESSOR_4KB",
        "DEDICATED_DECOMPRESSOR_8KB",
        "DEDICATED_DECOMPRESSOR_16KB",
        "DEDICATED_DECOMPRESSOR_32KB",
    ] ),
    DEFAULT_WEBSOCKET_MAX_PAYLOAD_LENGTH = 1024 * 16, // 16 MiB
    DEFAULT_WEBSOCKET_COMPRESSION = [ "SHARED_COMPRESSOR", "SHARED_DECOMPRESSOR" ],
    DEFAULT_COMPRESS = false;

export default class HttpServer {
    #uws;
    #httpCompress;
    #webSocketCompress;
    #zlibOptions;
    #setRealIpFrom;
    #realIpHeader;

    #locations = {};
    #listenSocket;
    #hostname;
    #port;
    #listenOptions;
    #requests = new Set();
    #webSockets = new Set();
    #lifecycleManager;

    constructor ( {
        httpCompress,
        webSocketCompress,
        zlibOptions,
        setRealIpFrom,
        realIpHeader,

        // TLS
        localTls,
        certificatePath,
        privateKeyPath,
        caPath,
        dhParamsPath,
        password,
        tlsCiphers,
        tlsPreferLowMemoryUsage,
    } = {} ) {
        if ( localTls ) {
            certificatePath ||= certificates.localCertificatePath;
            privateKeyPath ||= certificates.localPrivateKeyPath;
        }

        this.#uws = certificatePath
            ? uws.SSLApp( {
                "cert_file_name": certificatePath,
                "key_file_name": privateKeyPath,
                "ca_file_name": caPath,
                "dh_params_file_name": dhParamsPath || certificates.dhParamsPath,
                "passphrase": password,
                "ssl_ciphers": tlsCiphers,
                "ssl_prefer_low_memory_usage": tlsPreferLowMemoryUsage,
            } )
            : uws.App();

        this.#httpCompress = httpCompress ?? DEFAULT_COMPRESS;
        this.#webSocketCompress = webSocketCompress ?? DEFAULT_COMPRESS;
        this.#zlibOptions = zlibOptions;

        if ( setRealIpFrom ) {
            this.#setRealIpFrom = Array.isArray( setRealIpFrom )
                ? setRealIpFrom
                : [ setRealIpFrom ];
        }

        this.#realIpHeader = realIpHeader;

        this.#lifecycleManager = new LifecycleManager( {
            "onStart": this.#start.bind( this ),
            "onStop": this.#stop.bind( this ),
            "onDestroyThreads": this.#destroyThreads.bind( this ),
        } );

        // stop accepting new connections as soon as stop is requested, don't wait for active requests
        this.#lifecycleManager.on( "stopping", this.#beginStop.bind( this ) );
    }

    // properties
    get httpCompress () {
        return this.#httpCompress;
    }

    get webSocketCompress () {
        return this.#webSocketCompress;
    }

    get zlibOptions () {
        return this.#zlibOptions;
    }

    get setRealIpFrom () {
        return this.#setRealIpFrom;
    }

    get realIpHeader () {
        return this.#realIpHeader;
    }

    get hostname () {
        return this.#hostname;
    }

    get port () {
        return this.#port;
    }

    get isStarted () {
        return this.#lifecycleManager.isStarted;
    }

    get locations () {
        return this.#locations;
    }

    // public
    async start ( { hostname = "127.0.0.1", port = 80, exclusive = true, mode = "rw-rw-rw-" } = {} ) {

        // options are applied only if the server is stopped, otherwise they must not override options of the running listener
        if ( this.#lifecycleManager.isStopped ) {
            this.#listenOptions = {
                hostname,
                port,
                exclusive,
                mode,
            };
        }

        const res = await this.#lifecycleManager.start();

        // stop was aborted by this start, but the listen socket was already closed
        if ( res.ok && this.#lifecycleManager.isStarted && !this.#listenSocket && this.#listenOptions ) {
            return this.#listen( this.#listenOptions );
        }

        return res;
    }

    async stop () {
        return this.#lifecycleManager.stop();
    }

    async forceStop () {
        return this.#lifecycleManager.forceStop();
    }

    addServerName ( hostname, { certificatePath, privateKeyPath, caPath, dhParamsPath, password, tlsCiphers, tlsPreferLowMemoryUsage } = {} ) {
        this.#uws.addServerName( hostname, {
            "cert_file_name": certificatePath,
            "key_file_name": privateKeyPath,
            "ca_file_name": caPath,
            "dh_params_file_name": dhParamsPath || certificates.dhParamsPath,
            "passphrase": password,
            "ssl_ciphers": tlsCiphers,
            "ssl_prefer_low_memory_usage": tlsPreferLowMemoryUsage,
        } );

        return this;
    }

    removeServerName ( hostname ) {
        this.#uws.removeServerName( hostname );

        return this;
    }

    onMissingServerName ( callback ) {
        this.#uws.missingServerName( callback );

        return this;
    }

    // XXX
    domain ( domain ) {
        this.#uws.domain( domain );

        return this;
    }

    any ( location, callback ) {
        return this.#method( "any", location, callback );
    }

    get ( location, callback ) {
        return this.#method( "get", location, callback );
    }

    post ( location, callback ) {
        return this.#method( "post", location, callback );
    }

    options ( location, callback ) {
        return this.#method( "options", location, callback );
    }

    delete ( location, callback ) {
        return this.#method( "del", location, callback );
    }

    patch ( location, callback ) {
        return this.#method( "patch", location, callback );
    }

    put ( location, callback ) {
        return this.#method( "put", location, callback );
    }

    head ( location, callback ) {
        return this.#method( "head", location, callback );
    }

    connect ( location, callback ) {
        return this.#method( "connect", location, callback );
    }

    trace ( location, callback ) {
        return this.#method( "trace", location, callback );
    }

    ws ( location, { onUpgrade, onConnect, createConnection, maxPayloadLength, idleTimeout, sendPingsAutomatically, compress, compression, maxBackpressure } = {} ) {
        maxPayloadLength ??= DEFAULT_WEBSOCKET_MAX_PAYLOAD_LENGTH;

        // seconds, 0 - don't disconnect on timeout
        idleTimeout ??= 120;

        // sends pings every idleTimeout - 2 seconds
        // disabled, if idleTimeout is 0
        sendPingsAutomatically ??= true;
        if ( !idleTimeout ) sendPingsAutomatically = false;

        // 0 - disable backpressure check. Internal unsent messages buffer can grow without limit.
        // >0 - some published or sent messages can be dropped. Need to create more complex code, that will check bufferedAmount before send and continue send after drained. For publishing it is impossible to control this, published messages will be dropped automatically in case of backpressure
        maxBackpressure ??= 0;

        // compression
        if ( !compression ) {
            compression = "DISABLED";
        }
        else if ( compression === true ) {
            compression = DEFAULT_WEBSOCKET_COMPRESSION;
        }

        if ( !Array.isArray( compression ) ) compression = [ compression ];

        compression = compression.reduce( ( compression, value ) => {
            if ( !WEBSOCKET_COMPRESSIONS.has( value ) ) throw new Error( `Invalid compression constant ${ value }` );

            if ( compression == null ) compression = uws[ value ];
            else compression |= uws[ value ];

            return compression;
        }, null );

        compress ??= this.webSocketCompress;

        const options = {
            maxPayloadLength,
            idleTimeout,
            sendPingsAutomatically,
            compression,
            maxBackpressure,
            "upgrade": ( res, req, socketContext ) => {
                req = this.#createRequest( res, req, socketContext );

                if ( !req ) {
                    return;
                }
                else if ( onUpgrade ) {
                    this.#callHandler( req, onUpgrade );
                }
                else {
                    req.upgrade();
                }
            },
            "open": ws => {
                this.#webSockets.add( ws );

                if ( createConnection ) {
                    ws.connection = createConnection( this, ws, { compress } );
                }
                else {
                    ws.connection = new WebSocketConnection( this, ws, { compress } );
                }

                if ( onConnect ) onConnect( ws.connection );
            },
            "close": ( ws, status, statusText ) => {
                this.#webSockets.delete( ws );

                const res = result( [ status, Buffer.from( statusText ).toString() ] );

                ws.connection._onDisconnect( res );
            },
            "message": ( ws, data, isBinary ) => {
                ws.connection._onMessage( data, isBinary );
            },
            "drain": ws => {
                ws.connection._onDrain();
            },
        };

        this.#method( "ws", location, options );

        return this;
    }

    file ( location, file, { headers } = {} ) {
        location = this.#normalizeLocation( location );

        headers = new Headers( headers );

        headers.contentDisposition.set( "inline" );

        this.get( location, req => {
            var message;

            if ( file instanceof File ) {
                message = new Message( {
                    headers,
                    "body": file,
                } );
            }
            else {
                message = new Message( {
                    headers,
                    "body": new File( { "path": file } ),
                } );
            }

            req.end( message );
        } );

        return this;
    }

    directory ( location, directory, { headers } = {} ) {
        location = this.#normalizeLocation( location );

        headers = new Headers( headers );

        headers.contentDisposition.set( "inline" );

        if ( directory instanceof URL ) directory = fileURLToPath( directory );

        const indexPath = path.join( directory, "index.html" );

        if ( location === "" ) {

            // 301 /index.html -> /
            this.get( "/index.html", req => {
                req.end( { "status": 301, "headers": { "location": "/" } } );
            } );
        }
        else {

            // 301 /location -> /location/
            this.get( location, req => {
                req.end( { "status": 301, "headers": { "location": `${ location }/` } } );
            } );

            // 301 /location/index.html -> /location/
            this.get( `${ location }/index.html`, req => {
                req.end( { "status": 301, "headers": { "location": `${ location }/` } } );
            } );
        }

        this.get( `${ location }/*`, req => {
            const filepath = req.path.slice( location.length );

            var message;

            if ( filepath === "/" ) {
                message = new Message( {
                    headers,
                    "body": new File( { "path": indexPath } ),
                } );
            }
            else {
                message = new Message( {
                    headers,
                    "body": new File( { "path": path.join( directory, filepath ) } ),
                } );
            }

            req.end( message );
        } );

        return this;
    }

    webpack ( location, directory, { compress } = {} ) {
        location = this.#normalizeLocation( location );

        if ( directory instanceof URL ) directory = fileURLToPath( directory );

        const indexPath = path.join( directory, "index.html" );

        const optionsRevalidate = {
                "headers": {
                    "cache-control": "public, max-age=1",
                    "content-disposition": "inline",
                },
                "options": {
                    compress,
                },
            },
            optionsCacheForever = {
                "headers": {
                    "cache-control": "public, max-age=30672000",
                    "content-disposition": "inline",
                },
                "options": {
                    compress,
                },
            };

        if ( location === "" ) {

            // 301 /index.html -> /
            this.get( "/index.html", req => {
                req.end( {
                    "status": 301,
                    "headers": {
                        "location": "/",
                    },
                } );
            } );
        }
        else {

            // 301 /location -> /location/
            this.get( location, req => {
                req.end( {
                    "status": 301,
                    "headers": {
                        "location": `${ location }/`,
                    },
                } );
            } );

            // 301 /location/index.html -> /location/
            this.get( `${ location }/index.html`, req => {
                req.end( {
                    "status": 301,
                    "headers": {
                        "location": `${ location }/`,
                    },
                } );
            } );
        }

        this.get( `${ location }/*`, req => {
            const filepath = req.path.slice( location.length );

            var message;

            // index.html - must revalidate
            if ( filepath === "/" ) {
                message = new Message( {
                    ...optionsRevalidate,
                    "body": new File( {
                        "path": indexPath,
                    } ),
                } );
            }

            // files from the root dir - must revalidate
            else if ( filepath.indexOf( "/", 1 ) === -1 ) {
                message = new Message( {
                    ...optionsRevalidate,
                    "body": new File( {
                        "path": path.join( directory, filepath ),
                    } ),
                } );
            }

            // files from the sub-directories - cache forever
            else {
                message = new Message( {
                    ...optionsCacheForever,
                    "body": new File( {
                        "path": path.join( directory, filepath ),
                    } ),
                } );
            }

            message.contentDisposition.delete();

            req.end( message );
        } );

        return this;
    }

    // private
    #normalizeLocation ( location ) {

        // ensure slash in beginning and no trailing slash for location
        if ( !location.startsWith( "/" ) ) location = "/" + location;

        if ( location.endsWith( "/" ) ) location = location.slice( 0, -1 );

        return location;
    }

    #method ( method, location, callback ) {
        this.#locations[ method ] = [
            ...new Set( [

                //
                location,
                ...( this.#locations[ method ] || [] ),
            ] ),
        ].sort();

        if ( method === "ws" ) {
            this.#uws.ws( location, callback );
        }
        else {
            this.#uws[ method ]( location, ( res, req ) => {
                req = this.#createRequest( res, req );

                if ( !req ) return;

                this.#callHandler( req, callback );
            } );
        }

        return this;
    }

    #createRequest ( res, req, socketContext ) {
        req = new Request( this, req, res, socketContext );

        if ( !this.#lifecycleManager.isStarted || this.#lifecycleManager.isStopping ) {
            req.close( -32_816 );

            return;
        }
        else {
            this.#lifecycleManager.beginRequest();

            this.#requests.add( req );

            req.on( "end", () => {

                // ignore repeated "end" event
                if ( !this.#requests.delete( req ) ) return;

                this.#lifecycleManager.endRequest();
            } );

            return req;
        }
    }

    // closes the request if the handler failed, so the active threads counter is not leaked
    #callHandler ( req, callback ) {
        const onError = () => {
            if ( !req.isEnded ) req.close( 500 );
        };

        try {
            const res = callback( req );

            if ( res instanceof Promise ) {
                res.catch( e => {
                    onError();

                    throw e;
                } );
            }
        }
        catch ( e ) {
            onError();

            throw e;
        }
    }

    async #start ( signal ) {

        // stopped while waiting for the previous operation
        if ( signal.aborted ) return result( [ 500, "Aborted" ] );

        return this.#listen( this.#listenOptions );
    }

    async #stop () {
        this.#closeListenSocket();
    }

    async #listen ( { hostname, port, exclusive, mode } ) {
        return new Promise( resolve => {
            const isUnixSocket = hostname.includes( "/" );

            // listen unix socket
            if ( isUnixSocket ) {
                this.#uws.listen_unix( async socket => {
                    if ( socket ) {
                        if ( mode ) {
                            try {
                                await chmod( hostname, mode );
                            }
                            catch ( e ) {
                                uws.us_listen_socket_close( socket );

                                resolve(
                                    result.fromError( e, {
                                        "log": false,
                                    } )
                                );

                                return;
                            }
                        }

                        this.#listenSocket = socket;
                        this.#hostname = hostname;
                        this.#port = null;

                        resolve(
                            result( [ 200, `Listening at: ${ hostname }` ], {
                                "host": hostname,
                                isUnixSocket,
                                hostname,
                            } )
                        );
                    }
                    else {
                        resolve(
                            result( [ 500, `Unable to listen at: ${ hostname }` ], {
                                "host": hostname,
                                isUnixSocket,
                                hostname,
                            } )
                        );
                    }
                }, hostname );
            }

            // listen IP address
            else {
                this.#uws.listen( hostname, port, exclusive
                    ? 1
                    : 0, socket => {
                    if ( socket ) {
                        port = uws.us_socket_local_port( socket );

                        this.#listenSocket = socket;
                        this.#hostname = hostname;
                        this.#port = port;

                        const host = `${ hostname }:${ port }`;

                        resolve(
                            result( [ 200, `Listening at: ${ host }` ], {
                                host,
                                isUnixSocket,
                                hostname,
                                port,
                            } )
                        );
                    }
                    else {
                        const host = `${ hostname }:${ port }`;

                        resolve(
                            result( [ 500, `Unable to listen at: ${ host }` ], {
                                host,
                                isUnixSocket,
                                hostname,
                                port,
                            } )
                        );
                    }
                } );
            }
        } );
    }

    // stop requested: stop accepting new connections and close websockets, active requests are still awaited
    #beginStop () {
        this.#closeListenSocket();

        this.#closeWebSockets();
    }

    // force stop: additionally close all active requests
    #destroyThreads () {
        this.#closeListenSocket();

        this.#closeWebSockets();

        // abrupt close without status: aborts the response, emits "abort" and "end"
        // eslint-disable-next-line no-fix/unicorn/no-useless-spread
        for ( const req of [ ...this.#requests ] ) {
            req.close();
        }
    }

    #closeListenSocket () {
        if ( !this.#listenSocket ) return;

        uws.us_listen_socket_close( this.#listenSocket );

        this.#listenSocket = null;
        this.#hostname = null;
        this.#port = null;
    }

    #closeWebSockets () {
        // eslint-disable-next-line no-fix/unicorn/no-useless-spread
        for ( const ws of [ ...this.#webSockets ] ) {
            try {
                ws.end( 1001, "Server is stopping" );
            }
            catch {}
        }
    }
}
