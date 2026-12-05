import { isUtf8 } from "node:buffer";
import { instantFromHttpDate, instantToHttpDate } from "#lib/dates";

const NUMBER_RE = /^[+\-]?(?:\d+(?:\.\d*)?|\.\d+)(?:E[+\-]?\d+)?$/iv,
    BINARY_RE = /^:[\d+\/=A-Za-z]*:$/v;

export function encodeValue ( value, { rfc5987 } = {} ) {

    // null
    if ( value == null ) {
        return "";
    }

    // string
    else if ( typeof value === "string" ) {
        return encodeString( value, { rfc5987 } );
    }

    // number
    else if ( typeof value === "number" ) {
        if ( !Number.isFinite( value ) ) {
            throw new TypeError( "Invalid number value" );
        }

        return value.toString();
    }

    // true
    else if ( value === true ) {
        return "?1";
    }

    // false
    else if ( value === false ) {
        return "?0";
    }

    // Buffer
    else if ( Buffer.isBuffer( value ) ) {
        return `:${ value.toBase64() }:`;
    }

    // Temporal
    else if ( value instanceof Temporal.Instant || value instanceof Temporal.ZonedDateTime ) {
        return instantToHttpDate( value );
    }

    throw new TypeError( "Invalid value type" );
}

export function encodeString ( value, { rfc5987 } = {} ) {

    // stringify
    if ( typeof value !== "string" ) {
        value = String( value );
    }

    // RFC 5987
    // https://datatracker.ietf.org/doc/html/rfc5987
    if ( rfc5987 ) {

        // encodeURIComponent does not encode ' ( ) *, but they are not allowed in "attr-char"
        return `utf-8''${ encodeURIComponent( value ).replaceAll( /['\(\)*]/gv, char => "%" + char.codePointAt( 0 ).toString( 16 ).toUpperCase() ) }`;
    }

    // quote
    else {

        // encode
        value = value.replaceAll( /[\u{0}-\u{1F}\u{7F}]/gv, char => encodeURIComponent( char ) );

        // escape
        value = value.replaceAll( /["\\]/gv, char => `\\${ char }` );

        // quote
        value = `"${ value }"`;

        return value;
    }
}

export function encodeEtag ( etag, { weak } = {} ) {
    if ( etag == null ) {
        return;
    }
    else if ( Buffer.isBuffer( etag ) ) {
        etag = etag.toBase64();
    }
    else if ( typeof etag !== "string" ) {
        etag = String( etag );
    }

    if ( !etag ) {
        return '""';
    }
    else if ( etag === "*" ) {
        return etag;
    }
    else {
        etag = `"${ etag.replaceAll( /[\u{0}-\u{20}"\u{7F}]/gv, char => encodeURIComponent( char ) ) }"`;

        if ( weak ) {
            etag = "W/" + etag;
        }

        return etag;
    }
}

export function decodeValue ( value, { utf8, rfc5987 } = {} ) {
    if ( value == null ) {
        return null;
    }

    // not a string
    else if ( typeof value !== "string" ) {
        return value;
    }

    // quoted string
    else if ( value.length > 1 && value.startsWith( '"' ) && value.endsWith( '"' ) ) {
        return decodeString( value, { utf8 } );
    }

    // false
    else if ( value === "?0" ) {
        return false;
    }

    // true
    else if ( value === "?1" ) {
        return true;
    }

    // binary
    else if ( BINARY_RE.test( value ) ) {
        return Buffer.from( value.slice( 1, -1 ), "base64" );
    }

    // RFC 5987
    else if ( rfc5987 ) {
        return decodeString( value, { utf8, rfc5987 } );
    }
    else {

        // number
        if ( NUMBER_RE.test( value ) ) {
            const number = Number( value );

            if ( Number.isFinite( number ) ) {
                return number;
            }
        }

        // http date
        try {
            return instantFromHttpDate( value );
        }
        catch {}

        // unquoted string
        return decodeString( value, { utf8 } );
    }
}

export function decodeString ( value, { utf8 = true, rfc5987, unescape = true } = {} ) {
    if ( value == null ) {
        value = "";
    }
    else if ( typeof value !== "string" ) {
        value = String( value );
    }

    // RFC 5987
    // https://datatracker.ietf.org/doc/html/rfc5987
    if ( rfc5987 ) {
        const match = value.match( /^(?<encoding>[\dA-Za-z\-]+)'(?<language>[A-Z_a-z\-]*)'(?<value>.+)$/v );
        if ( !match ) return;

        try {
            return decodeURIComponent( match.groups.value );
        }
        catch {
            return;
        }
    }
    else {

        // upgrade to "utf8"
        UPGRADE_TO_UTF8: if ( utf8 ) {

            // is "ascii" string
            if ( !/[^\u{0}-\u{7F}]/v.test( value ) ) break UPGRADE_TO_UTF8;

            // already "utf8" string, characters outside of "latin1" range will be truncated by Buffer
            if ( /[^\u{0}-\u{FF}]/v.test( value ) ) break UPGRADE_TO_UTF8;

            const buffer = Buffer.from( value, "latin1" );

            // not a valid "utf8" string
            if ( !isUtf8( buffer ) ) break UPGRADE_TO_UTF8;

            value = buffer.toString();
        }

        // quoted string
        if ( value.length > 1 && value.startsWith( '"' ) && value.endsWith( '"' ) ) {

            // unquote
            value = value.slice( 1, -1 );

            // unescape
            if ( unescape ) {
                value = value.replaceAll( /\\(["\\])/gv, match => match[ 1 ] );
            }

            return value;
        }

        // unquoted string
        else {
            return value;
        }
    }
}

export function decodeNumber ( value ) {
    if ( value == null || typeof value === "boolean" ) return;

    if ( typeof value === "string" && !value.trim() ) return;

    value = Number( value );

    if ( Number.isFinite( value ) ) {
        return value;
    }
}

export function decodeInteger ( value ) {
    if ( value == null || typeof value === "boolean" ) return;

    if ( typeof value === "string" && !value.trim() ) return;

    value = Number( value );

    if ( Number.isInteger( value ) ) {
        return value;
    }
}

export function decodeBoolean ( value, { defaultValue = true } = {} ) {
    if ( value == null ) {
        return defaultValue;
    }
    else if ( value === "?0" ) {
        return false;
    }
    else if ( value === "?1" ) {
        return true;
    }
}

export function decodeBinary ( value ) {
    if ( typeof value === "string" && BINARY_RE.test( value ) ) {
        return Buffer.from( value.slice( 1, -1 ), "base64" );
    }
}

export function decodeHttpDate ( value ) {
    try {
        return instantFromHttpDate( value );
    }
    catch {}
}

export function decodeUriComponent ( value ) {
    try {
        return decodeURIComponent( value );
    }
    catch {

        // malformed escape sequence, keep value as is
        return value;
    }
}
