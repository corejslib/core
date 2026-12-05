import Cookie from "#lib/http/cookie";
import Header from "#lib/http/headers/header";
import { decodeUriComponent } from "#lib/http/headers/utils";
import { isPlainObject } from "#lib/utils";

const NAME = "cookie",
    VALUES_SEPARATOR = ";";

export default class CookieHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get valuesSeparator () {
        return VALUES_SEPARATOR;
    }

    get cookies () {
        return this._getField( "cookies" );
    }

    // protected
    _encodeValue ( value ) {
        if ( isPlainObject( value ) ) {
            return Cookie.new( value ).toCookieHeader();
        }
        else if ( value instanceof Cookie ) {
            return value.toCookieHeader();
        }
        else {
            return super._encodeValue( value );
        }
    }

    _parse ( value, parser ) {

        // null prototype: cookie names come from untrusted input ("__proto__" must be a regular key)
        const cookies = Object.create( null );

        for ( const header of value.split( ";" ) ) {
            const body = header.trim();

            // skip empty segments: "a=1;;b=2", "a=1;"
            if ( !body ) continue;

            const idx = body.indexOf( "=" );

            let cookie;

            if ( idx < 0 ) {
                cookie = {
                    "name": "",
                    "value": decodeUriComponent( body ),
                };
            }
            else {
                cookie = {
                    "name": decodeUriComponent( body.slice( 0, idx ).trim() ),
                    "value": decodeUriComponent( body.slice( idx + 1 ).trim() ),
                };
            }

            cookie = new Cookie( cookie );

            cookies[ cookie.name ] = cookie;
        }

        return {
            cookies,
        };
    }
}
