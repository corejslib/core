import Header from "#lib/http/headers/header";
import { encodeEtag } from "#lib/http/headers/utils";
import { isPlainObject } from "#lib/utils";

const NAME = "etag";

export default class EtagHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get etag () {
        return this._getField( "etag" );
    }

    get isWeak () {
        return this._getField( "weak" );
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
        const etag = parser.parseItem( value, { "bare": true } );
        if ( !etag ) return;

        return {
            "etag": etag.value,
            "weak": etag.value.startsWith( "W/" ),
        };
    }

    _build ( fields ) {
        return encodeEtag( fields.etag, {
            "weak": fields.weak,
        } );
    }
}
