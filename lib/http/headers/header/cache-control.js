import Header from "#lib/http/headers/header";
import { decodeInteger, decodeString } from "#lib/http/headers/utils";
import { isPlainObject } from "#lib/utils";

const NAME = "cache-control";

// directive without value, or with the optional value ("no-cache=\"set-cookie\"", "private=\"x\""), the value is ignored
const decodeFlag = () => true;

// delta-seconds, the value can be quoted
const decodeSeconds = value => {
    const number = decodeInteger( decodeString( value ) );

    if ( number >= 0 ) return number;
};

const DIRECTIVES = {
    "immutable": decodeFlag,
    "max-age": decodeSeconds,

    // "max-stale" without value means that any staleness is acceptable
    "max-stale": value => ( value == null
        ? true
        : decodeSeconds( value ) ),
    "min-fresh": decodeSeconds,
    "must-revalidate": decodeFlag,
    "must-understand": decodeFlag,
    "no-cache": decodeFlag,
    "no-store": decodeFlag,
    "no-transform": decodeFlag,
    "only-if-cached": decodeFlag,
    "private": decodeFlag,
    "proxy-revalidate": decodeFlag,
    "public": decodeFlag,
    "s-maxage": decodeSeconds,
    "stale-if-error": decodeSeconds,
    "stale-while-revalidate": decodeSeconds,
};

export default class CacheControlHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get immutable () {
        return this._getField( "immutable" );
    }

    get maxAge () {
        return this._getField( "max-age" );
    }

    get maxStale () {
        return this._getField( "max-stale" );
    }

    get minFresh () {
        return this._getField( "min-fresh" );
    }

    get mustRevalidate () {
        return this._getField( "must-revalidate" );
    }

    get mustUnderstand () {
        return this._getField( "must-understand" );
    }

    get noCache () {
        return this._getField( "no-cache" );
    }

    get noStore () {
        return this._getField( "no-store" );
    }

    get noTransform () {
        return this._getField( "no-transform" );
    }

    get onlyIfCached () {
        return this._getField( "only-if-cached" );
    }

    get private () {
        return this._getField( "private" );
    }

    get proxyRevalidate () {
        return this._getField( "proxy-revalidate" );
    }

    get public () {
        return this._getField( "public" );
    }

    get sMaxage () {
        return this._getField( "s-maxage" );
    }

    get staleIfError () {
        return this._getField( "stale-if-error" );
    }

    get staleWhileRevalidate () {
        return this._getField( "stale-while-revalidate" );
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
        const data = parser.parseDictionary( value, { "bare": true } );
        if ( !data ) return;

        const fields = {};

        for ( const item of Object.values( data ) ) {
            const decoder = DIRECTIVES[ item.key ];
            if ( !decoder ) continue;

            const value = decoder( item.value );
            if ( value == null ) continue;

            fields[ item.key ] = value;
        }

        return fields;
    }

    _build ( fields ) {
        const directives = [];

        for ( const [ key, value ] of Object.entries( fields ) ) {
            if ( !DIRECTIVES[ key ] ) continue;

            if ( value == null ) continue;

            if ( value === false ) continue;

            if ( value === true ) {
                directives.push( key );
            }
            else {
                directives.push( `${ key }=${ value }` );
            }
        }

        return directives.join( ", " );
    }
}
