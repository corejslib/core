import Header from "#lib/http/headers/header";
import { AUTH_SCHEMES } from "#lib/http/headers/names";
import { decodeString, encodeString } from "#lib/http/headers/utils";
import { isPlainObject } from "#lib/utils";

// https://datatracker.ietf.org/doc/html/rfc7235#section-2.1
const NAME = "www-authenticate",
    TOKEN68_RE = /^[\w\-.~+\/]+=*$/v;

export default class WwwAuthenticateHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get scheme () {
        return this._getField( "scheme" );
    }

    get realm () {
        return this._getField( "realm" );
    }

    get service () {
        return this._getField( "service" );
    }

    get algorithm () {
        return this._getField( "algorithm" );
    }

    get nonce () {
        return this._getField( "nonce" );
    }

    get opaque () {
        return this._getField( "opaque" );
    }

    get qop () {
        return this._getField( "qop" );
    }

    get uri () {
        return this._getField( "uri" );
    }

    get scope () {
        return this._getField( "scope" );
    }

    get stale () {
        return this._getField( "stale" );
    }

    get token () {
        return this._getField( "token" );
    }

    // protected
    _encodeValue ( value ) {
        if ( isPlainObject( value ) ) {
            return this._build( value );
        }
        else {
            return super._encodeValue( value );
        }
    }

    _parse ( value, parser ) {
        const fields = {};

        // scheme can be used without parameters, for example: "Bearer"
        const match = value.match( /^\s*(?<scheme>[\w\-]+)(?:\s+|$)/v );
        if ( !match ) return;

        fields.scheme = match.groups.scheme.toLowerCase();

        value = value.slice( match[ 0 ].length ).trim();

        // token68, for example: "Negotiate <base64>"
        if ( TOKEN68_RE.test( value ) ) {
            fields.token = value;

            return fields;
        }

        const data = parser.parseDictionary( value, { "bare": true } );
        if ( !data ) return;

        for ( const [ key, item ] of Object.entries( data ) ) {

            // all parameters are strings (token or quoted-string), numeric looking "nonce" or "opaque" must not be converted to number
            fields[ key ] = item.value == null
                ? null
                : decodeString( item.value );

            // "stale" is a boolean flag
            if ( key === "stale" && typeof fields[ key ] === "string" ) {
                const stale = fields[ key ].toLowerCase();

                if ( stale === "true" ) {
                    fields[ key ] = true;
                }
                else if ( stale === "false" ) {
                    fields[ key ] = false;
                }
            }
        }

        return fields;
    }

    _build ( fields ) {
        if ( !fields.scheme ) {
            return;
        }
        else {
            const scheme = String( fields.scheme ).toLowerCase(),
                schemeName = AUTH_SCHEMES[ scheme ] || scheme,
                values = [];

            for ( const [ name, value ] of Object.entries( fields ) ) {
                if ( name === "scheme" || name === "token" || value == null ) {
                    continue;
                }

                // "stale=true"
                else if ( typeof value === "boolean" ) {
                    values.push( `${ name }=${ value }` );
                }
                else {
                    values.push( `${ name }=${ encodeString( value ) }` );
                }
            }

            // token68
            if ( fields.token != null && !values.length ) {
                return `${ schemeName } ${ fields.token }`;
            }

            return values.length
                ? `${ schemeName } ${ values.join( ", " ) }`
                : schemeName;
        }
    }
}
