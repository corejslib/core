import Hostname from "#lib/hostname";
import Cookie from "#lib/http/cookie";
import { isEmptyObject } from "#lib/utils";

// NOTE: http://bayou.io/draft/cookie.domain.html

function decodePathname ( pathname ) {
    try {
        return decodeURIComponent( pathname );
    }
    catch {
        return pathname;
    }
}

export default class Cookies {
    #cookies = {};

    // public
    addCookies ( cookies ) {
        if ( !cookies ) return;

        if ( cookies instanceof Cookies ) {
            cookies = cookies.toJSON();
        }

        for ( const domain in cookies ) {
            for ( const path in cookies[ domain ] ) {
                for ( const name in cookies[ domain ][ path ] ) {
                    const cookie = Cookie.new( cookies[ domain ][ path ][ name ] );

                    this.#add( domain, path, cookie );
                }
            }
        }
    }

    add ( url, cookies ) {
        if ( !cookies ) return;

        if ( !Array.isArray( cookies ) ) cookies = [ cookies ];

        if ( !( url instanceof URL ) ) url = new URL( url );

        const urlIsSecure = url.protocol === "https:",
            originDomain = new Hostname( url.hostname ),
            requestPath = decodePathname( url.pathname ),

            // default path is the directory of the request path
            defaultPath = requestPath.slice( 0, requestPath.lastIndexOf( "/" ) + 1 ) || "/";

        for ( let cookie of cookies ) {
            cookie = Cookie.new( cookie );

            if ( cookie.name.startsWith( "__Secure-" ) ) {
                if ( !cookie.secure || !urlIsSecure ) continue;
            }
            else if ( cookie.name.startsWith( "__Host-" ) ) {
                if ( !cookie.secure || !urlIsSecure || cookie.domain || cookie.path !== "/" ) continue;
            }

            let domain;

            // domain
            if ( cookie.domain ) {

                // domain is not valid
                if ( !cookie.domain.isValid ) {
                    continue;
                }

                // if the origin domain is an IP, the cover domain must be null
                // a cookie with an IP origin is only applicable to that IP
                else if ( originDomain.isIp ) {
                    if ( cookie.domain.ipAddress.ne( originDomain.ipAddress ) ) {
                        continue;
                    }
                }

                // Only the current domain can be set as the value,
                // or a domain of a higher order,
                // unless it is a public suffix
                else if ( cookie.domain.ascii !== originDomain.ascii ) {

                    // not a parent domain of the origin domain
                    if ( !( "." + originDomain.ascii ).endsWith( "." + cookie.domain.ascii ) ) {
                        continue;
                    }

                    // parent domain is a public suffix
                    else if ( cookie.domain.isPublicSuffix ) {
                        continue;
                    }
                }

                domain = cookie.domain.ascii;
            }
            else {
                domain = originDomain.ascii;
            }

            // path
            let path = cookie.path?.startsWith( "/" )
                ? cookie.path
                : defaultPath;

            if ( !path.endsWith( "/" ) ) path += "/";

            // not secure sites can't set secure cookies
            if ( domain !== "localhost" && cookie.secure && !urlIsSecure ) continue;

            this.#add( domain, path, cookie );
        }
    }

    get ( url ) {
        if ( !( url instanceof URL ) ) url = new URL( url );

        const cookies = {},
            urlIsSecure = url.protocol === "https:";

        var hostname,
            pathname = decodePathname( url.pathname );

        if ( !pathname.endsWith( "/" ) ) pathname += "/";

        while ( true ) {
            if ( !hostname ) {
                hostname = new Hostname( url.hostname );
            }
            else {
                hostname = hostname.parent;

                if ( !hostname ) break;
            }

            const domain = hostname.ascii;

            if ( !this.#cookies[ domain ] ) continue;

            // more specific (longer) paths first
            const paths = Object.keys( this.#cookies[ domain ] ).sort( ( a, b ) => b.length - a.length );

            for ( const path of paths ) {
                if ( pathname.startsWith( path ) ) {
                    for ( const cookie of Object.values( this.#cookies[ domain ][ path ] ) ) {

                        // cookie is expired
                        if ( cookie.isExpired ) {
                            this.delete( {
                                domain,
                                path,
                                "name": cookie.name,
                            } );

                            continue;
                        }

                        // if domain set in cookie - match subdomains
                        // else match domain only
                        if ( !cookie.domain && domain !== url.hostname ) {
                            continue;
                        }

                        if ( domain !== "localhost" && cookie.secure && !urlIsSecure ) continue;

                        if ( cookie.name.startsWith( "__Host-" ) ) {
                            if ( domain !== url.hostname ) continue;
                        }

                        cookies[ cookie.name ] ??= cookie.toCookieHeader();
                    }
                }
            }
        }

        return Object.values( cookies ).join( "; " );
    }

    delete ( { domain, path, name, session, expired } = {} ) {
        return this.#delete( { domain, path, name, session, expired } );
    }

    clear () {
        this.#cookies = {};
    }

    toJSON () {
        return this.#cookies;
    }

    toString () {
        return JSON.stringify( this.#cookies, null, 4 );
    }

    // private
    #add ( domain, path, cookie ) {
        if ( cookie.isExpired ) {
            this.#delete( {
                domain,
                path,
                "name": cookie.name,
            } );
        }
        else {
            this.#cookies[ domain ] ??= {};
            this.#cookies[ domain ][ path ] ??= {};
            this.#cookies[ domain ][ path ][ cookie.name ] = cookie;
        }
    }

    #delete ( { domain, path, name, session, expired } = {} ) {

        // no domain or match sub-domains
        if ( domain == null || domain.startsWith( "." ) ) {
            for ( const _domain in this.#cookies ) {

                // match domain and sub-domains
                if ( domain != null ) {
                    if ( !( "." + _domain ).endsWith( domain ) ) {
                        continue;
                    }
                }

                this.#deleteDomainCookies( _domain, { path, name, session, expired } );
            }
        }

        // strict match domain
        else {
            this.#deleteDomainCookies( domain, { path, name, session, expired } );
        }
    }

    #deleteDomainCookies ( domain, { path, name, session, expired } = {} ) {

        // domain not exists
        if ( !this.#cookies[ domain ] ) {
            return;
        }

        // domain exists
        else {
            var deleted;

            if ( path == null ) {

                // no filters, delete full domain
                if ( name == null && !session && !expired ) {
                    delete this.#cookies[ domain ];

                    return true;
                }
                else {
                    for ( const _path in this.#cookies[ domain ] ) {
                        if ( this.#deleteDomainPathCookies( domain, _path, { name, session, expired } ) ) {
                            deleted = true;
                        }
                    }
                }
            }

            // delete path by name
            else {
                if ( this.#deleteDomainPathCookies( domain, path, { name, session, expired } ) ) {
                    deleted = true;
                }
            }

            // delete domain if empty
            if ( deleted && isEmptyObject( this.#cookies[ domain ] ) ) {
                delete this.#cookies[ domain ];

                return true;
            }
        }
    }

    #deleteDomainPathCookies ( domain, path, { name, session, expired } = {} ) {

        // path not exists
        if ( !this.#cookies[ domain ]?.[ path ] ) {
            return;
        }

        // no filters, delete full path
        else if ( name == null && !session && !expired ) {
            delete this.#cookies[ domain ][ path ];

            return true;
        }

        // filter cookies
        else {
            let deleted;

            // delete cookie by name
            if ( name != null && this.#cookies[ domain ][ path ][ name ] ) {
                delete this.#cookies[ domain ][ path ][ name ];

                deleted = true;
            }

            // delete session and expired cookies
            if ( session || expired ) {
                for ( const _name in this.#cookies[ domain ][ path ] ) {
                    const cookie = this.#cookies[ domain ][ path ][ _name ];

                    if ( ( session && cookie.isSession ) || ( expired && cookie.isExpired ) ) {
                        delete this.#cookies[ domain ][ path ][ _name ];

                        deleted = true;
                    }
                }
            }

            // delete path if empty
            if ( deleted && isEmptyObject( this.#cookies[ domain ][ path ] ) ) {
                delete this.#cookies[ domain ][ path ];

                return true;
            }
        }
    }
}

export const cookies = new Cookies();
