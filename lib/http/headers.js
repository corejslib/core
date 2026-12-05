import Header from "#lib/http/headers/header";
import AcceptEncodingHeader from "#lib/http/headers/header/accept-encoding";
import AcceptRangesHeader from "#lib/http/headers/header/accept-ranges";
import AuthorizationHeader from "#lib/http/headers/header/authorization";
import CacheControlHeader from "#lib/http/headers/header/cache-control";
import ContentDispositionHeader from "#lib/http/headers/header/content-disposition";
import ContentEncodingHeader from "#lib/http/headers/header/content-encoding";
import ContentLengthHeader from "#lib/http/headers/header/content-length";
import ContentRangeHeader from "#lib/http/headers/header/content-range";
import ContentTypeHeader from "#lib/http/headers/header/content-type";
import CookieHeader from "#lib/http/headers/header/cookie";
import DateHeader from "#lib/http/headers/header/date";
import EtagHeader from "#lib/http/headers/header/etag";
import IfMatchHeader from "#lib/http/headers/header/if-match";
import IfModifiedSinceHeader from "#lib/http/headers/header/if-modified-since";
import IfNoneMatchHeader from "#lib/http/headers/header/if-none-match";
import IfRangeHeader from "#lib/http/headers/header/if-range";
import IfUnmodifiedSinceHeader from "#lib/http/headers/header/if-unmodified-since";
import LastModifiedHeader from "#lib/http/headers/header/last-modified";
import LocationHeader from "#lib/http/headers/header/location";
import ProxyAuthorizationHeader from "#lib/http/headers/header/proxy-authorization";
import RangeHeader from "#lib/http/headers/header/range";
import SetCookieHeader from "#lib/http/headers/header/set-cookie";
import TeHeader from "#lib/http/headers/header/te";
import TransferEncodingHeader from "#lib/http/headers/header/transfer-encoding";
import WwwAuthenticateHeader from "#lib/http/headers/header/www-authenticate";
import { toCamelCase } from "#lib/naming-conventions";

const CUSTOM_HEADERS = new Map(),

    // RFC 9110, 5.1: field-name = token
    NAME_RE = /^[\w!#$%&'*+\-.^`\|~]+$/v,

    // RFC 9110, 5.5: control characters (except HTAB) are not allowed in the field value
    INVALID_VALUE_RE = /[\u{0}-\u{8}\u{A}-\u{1F}\u{7F}]/v,

    // optional whitespace (SP / HTAB) around the field value
    OWS_RE = /^[ \t]+|[ \t]+$/gv;

function isValidName ( name ) {
    return typeof name === "string" && NAME_RE.test( name );
}

function isValidValue ( value ) {
    if ( value == null ) {
        return true;
    }
    else if ( typeof value === "string" ) {
        return !INVALID_VALUE_RE.test( value );
    }
    else if ( Array.isArray( value ) ) {
        return value.every( isValidValue );
    }
    else {

        // non-string values are encoded by the header itself
        return true;
    }
}

export default class Headers {
    #headers = new Map();

    constructor ( headers ) {
        if ( headers ) {
            if ( headers instanceof this.constructor ) {
                for ( const header of headers.values() ) {
                    this.#headers.set( header.headerName, new header.constructor( header ) );
                }
            }
            else {
                this.add( headers );
            }
        }
    }

    // static
    static new ( headers ) {
        if ( headers instanceof this ) {
            return headers;
        }
        else {
            return new this( headers );
        }
    }

    static parse ( buffer ) {
        const headers = new this();

        if ( Buffer.isBuffer( buffer ) ) buffer = buffer.toString( "latin1" );

        if ( typeof buffer !== "string" ) return headers;

        for ( const line of buffer.split( "\r\n" ) ) {

            // end of the headers block
            if ( !line ) break;

            // obsolete line folding (RFC 9112, 5.2) or whitespace before the name: skip the line
            if ( line.startsWith( " " ) || line.startsWith( "\t" ) ) continue;

            const idx = line.indexOf( ":" );

            // not a header line (status line, garbage)
            if ( idx <= 0 ) continue;

            // the name is not trimmed on purpose: whitespace before the colon makes the name invalid (RFC 9112, 5.1)
            // invalid name or value is skipped by add()
            headers.add( line.slice( 0, idx ), line.slice( idx + 1 ).replaceAll( OWS_RE, "" ) );
        }

        return headers;
    }

    static registerCustomHeader ( CustomHeaderClass ) {
        CUSTOM_HEADERS.set( CustomHeaderClass.headerName, CustomHeaderClass );

        Object.defineProperty( this.prototype, toCamelCase( CustomHeaderClass.headerName ), {
            "configurable": false,
            "enumerable": false,
            get () {
                return this.#get( CustomHeaderClass.headerName );
            },
        } );
    }

    // public
    has ( name ) {
        if ( typeof name !== "string" ) return false;

        return this.#headers.get( name.toLowerCase() )?.hasValue ?? false;
    }

    get ( name ) {
        if ( typeof name !== "string" ) return;

        return this.#headers.get( name.toLowerCase() )?.value;
    }

    set ( name, value ) {
        if ( name != null ) {
            if ( typeof name === "object" ) {
                this.#setEntries( this.#entriesOf( name ) );
            }
            else {
                this.#set( name, value );
            }
        }

        return this;
    }

    add ( name, value ) {
        if ( name != null ) {
            if ( typeof name === "object" ) {
                for ( const [ headerName, headerValue ] of this.#entriesOf( name ) ) this.#add( headerName, headerValue );
            }
            else {
                this.#add( name, value );
            }
        }

        return this;
    }

    delete ( name ) {
        if ( name != null ) {
            if ( typeof name === "object" ) {
                if ( Array.isArray( name ) ) {
                    for ( const key of name ) this.#delete( key );
                }
                else if ( typeof name.keys === "function" ) {
                    for ( const key of name.keys() ) this.#delete( key );
                }
                else {
                    for ( const key of Object.keys( name ) ) this.#delete( key );
                }
            }
            else {
                this.#delete( name );
            }
        }

        return this;
    }

    deleteContentHeaders () {
        for ( const [ name, header ] of this.#headers ) {
            if ( name.startsWith( "content-" ) ) header.delete();
        }

        return this;
    }

    clear () {
        this.#headers.clear();

        return this;
    }

    toString ( { crlf } = {} ) {
        const headers = Array.from( this.entries(), ( [ name, value ] ) => `${ name }: ${ value }\r\n` );

        if ( crlf ) {
            headers.push( "\r\n" );
        }

        return headers.join( "" );
    }

    toJSON () {
        return Object.fromEntries( this.values().map( header => [ header.headerNormalName, header.value ] ) );
    }

    toBuffer ( { crlf } = {} ) {
        return Buffer.from( this.toString( { crlf } ), "latin1" );
    }

    keys () {
        const keys = [];

        for ( const [ name, header ] of this.#headers ) {
            if ( header.hasValue ) keys.push( name );
        }

        return keys;
    }

    values () {
        return Array.from( this.#headers.values() ).filter( header => header.hasValue );
    }

    * entries () {
        for ( const header of this.#headers.values() ) {
            if ( !header.hasValue ) continue;

            if ( Array.isArray( header.value ) ) {
                for ( const value of header.value ) {
                    yield [ header.headerNormalName, value ];
                }
            }
            else {
                yield [ header.headerNormalName, header.value ];
            }
        }
    }

    [ Symbol.iterator ] () {
        return this.entries();
    }

    [ Symbol.for( "nodejs.util.inspect.custom" ) ] ( depth, options, inspect ) {
        return `${ this.constructor.name }: ${ inspect( this.toJSON(), options ) }`;
    }

    // private
    * #entriesOf ( source ) {

        // flat array: [ name, value, name, value, ... ]
        if ( Array.isArray( source ) ) {
            for ( let n = 0; n < source.length; n += 2 ) {
                yield [ source[ n ], source[ n + 1 ] ];
            }
        }

        // Map, Headers, etc.
        else if ( typeof source.entries === "function" ) {
            yield* source.entries();
        }

        // plain object
        else {
            yield* Object.entries( source );
        }
    }

    #get ( name, originalName ) {
        let header = this.#headers.get( name );

        if ( !header ) {
            header = new ( CUSTOM_HEADERS.get( name ) || Header )( originalName );

            this.#headers.set( name, header );
        }

        return header;
    }

    #set ( name, value ) {
        if ( !isValidName( name ) || !isValidValue( value ) ) return;

        try {
            this.#get( name.toLowerCase(), name ).set( value );
        }
        catch {}
    }

    #setEntries ( entries ) {
        const names = new Set();

        for ( const [ name, value ] of entries ) {
            if ( !isValidName( name ) || !isValidValue( value ) ) continue;

            const lowerCaseName = name.toLowerCase();

            // the first occurrence replaces the value, the following ones are added to it
            if ( names.has( lowerCaseName ) ) {
                this.#add( name, value );
            }
            else {
                names.add( lowerCaseName );

                this.#set( name, value );
            }
        }
    }

    #add ( name, value ) {
        if ( !isValidName( name ) || !isValidValue( value ) ) return;

        try {
            this.#get( name.toLowerCase(), name ).add( value );
        }
        catch {}
    }

    #delete ( name ) {
        if ( typeof name !== "string" ) return;

        this.#headers.get( name.toLowerCase() )?.delete();
    }
}

Headers.registerCustomHeader( AcceptEncodingHeader );
Headers.registerCustomHeader( AcceptRangesHeader );
Headers.registerCustomHeader( AuthorizationHeader );
Headers.registerCustomHeader( CacheControlHeader );
Headers.registerCustomHeader( ContentDispositionHeader );
Headers.registerCustomHeader( ContentEncodingHeader );
Headers.registerCustomHeader( ContentLengthHeader );
Headers.registerCustomHeader( ContentRangeHeader );
Headers.registerCustomHeader( ContentTypeHeader );
Headers.registerCustomHeader( CookieHeader );
Headers.registerCustomHeader( DateHeader );
Headers.registerCustomHeader( EtagHeader );
Headers.registerCustomHeader( IfMatchHeader );
Headers.registerCustomHeader( IfModifiedSinceHeader );
Headers.registerCustomHeader( IfNoneMatchHeader );
Headers.registerCustomHeader( IfRangeHeader );
Headers.registerCustomHeader( IfUnmodifiedSinceHeader );
Headers.registerCustomHeader( LastModifiedHeader );
Headers.registerCustomHeader( LocationHeader );
Headers.registerCustomHeader( ProxyAuthorizationHeader );
Headers.registerCustomHeader( RangeHeader );
Headers.registerCustomHeader( SetCookieHeader );
Headers.registerCustomHeader( TeHeader );
Headers.registerCustomHeader( TransferEncodingHeader );
Headers.registerCustomHeader( WwwAuthenticateHeader );
