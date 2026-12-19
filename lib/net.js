import net from "node:net";
import tls from "node:tls";

const DEFAULT_PORTS = {
    "ftp:": 21,
    "ftps:": 990,
    "gopher:": 70,
    "http:": 80,
    "https:": 443,
    "ws:": 80,
    "wss:": 443,
    "postgresql:": 5432,
    "postgresql+tls:": 5432,
    "redis:": 6379,
    "redis+tls:": 6379,
    "smtp:": 25,
    "smtp+tls:": 465,
    "smtp+starttls:": 587,
    "ssh:": 22,
};

// resolves when the socket emits the "event" (if specified), rejects if the socket emits an error or is closed first,
// "cancel" removes all listeners, the promise is never settled after that
function waitForSocket ( socket, event ) {
    let cancel;

    const promise = new Promise( ( resolve, reject ) => {
        const onEvent = () => {
                cleanup();

                resolve();
            },
            onError = e => {
                cleanup();

                reject( e );
            },
            onClose = () => {
                cleanup();

                reject( "Connection closed" );
            },
            cleanup = () => {
                if ( event ) socket.off( event, onEvent );

                socket.off( "error", onError );
                socket.off( "close", onClose );
            };

        cancel = cleanup;

        if ( event ) socket.once( event, onEvent );

        socket.once( "error", onError );
        socket.once( "close", onClose );
    } );

    return {
        promise,
        cancel,
    };
}

export function getDefaultPort ( protocol ) {
    return DEFAULT_PORTS[ protocol ];
}

export async function getRandomFreePort ( host ) {
    host ||= "127.0.0.1";

    return new Promise( ( resolve, reject ) => {
        const srv = net.createServer();

        srv.once( "error", reject );

        srv.listen( 0, host, () => {
            const port = srv.address().port;

            // resolve after the port is released
            srv.close( () => resolve( port ) );
        } );
    } );
}

export async function isPortFree ( port, host, { connectTimeout = 3000 } = {} ) {
    host ||= "127.0.0.1";

    try {
        const socket = await connect( {
            host,
            port,
            connectTimeout,
        } );

        socket.destroy();

        return false;
    }
    catch ( e ) {

        // port is free
        if ( e?.code === "ECONNREFUSED" ) {
            return true;
        }

        // error
        else {
            return false;
        }
    }
}

export async function connect ( { "tls": useTls, checkCertificate = true, connectTimeout, ...options } = {}, onConnect ) {
    if ( useTls ) {
        options.rejectUnauthorized = !!checkCertificate;
    }

    let socket, timeout;

    try {
        if ( connectTimeout ) {
            timeout = setTimeout( () => socket?.destroy( "Connection timeout" ), connectTimeout );
        }

        // can throw synchronously, for example on invalid options
        socket = useTls
            ? tls.connect( options )
            : net.connect( options );

        await waitForSocket( socket, useTls
            ? "secureConnect"
            : "connect" ).promise;

        if ( onConnect ) {
            const watcher = waitForSocket( socket );

            try {

                // "onConnect" is interrupted if the socket is closed or failed (including the connect timeout)
                await Promise.race( [ onConnect( socket ), watcher.promise ] );
            }
            finally {
                watcher.cancel();
            }
        }

        if ( socket.destroyed ) throw "Connection closed";

        return socket;
    }
    catch ( e ) {
        socket?.destroy();

        throw e;
    }
    finally {
        clearTimeout( timeout );
    }
}

export async function tryConnect ( { hostname, port, path, signal } = {} ) {
    return new Promise( resolve => {
        let socket;

        try {
            socket = net.connect( {
                "host": hostname || "127.0.0.1",
                port,
                path,
                signal,
            } );
        }
        catch {

            // invalid options
            resolve( false );

            return;
        }

        socket.once( "connect", () => {
            socket.destroy();

            resolve( true );
        } );

        socket.once( "error", () => {
            socket.destroy();

            resolve( false );
        } );
    } );
}
