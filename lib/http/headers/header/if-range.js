import Header from "#lib/http/headers/header";
import { decodeHttpDate } from "#lib/http/headers/utils";

const NAME = "if-range";

export default class IfRangeHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get date () {
        return this._getField( "date" );
    }

    get etag () {
        return this._getField( "etag" );
    }

    // protected
    _parse ( value, parser ) {
        value = value.trim();
        if ( !value ) return;

        // http date contains ",", so it must be checked before parsing as a list
        const date = decodeHttpDate( value );

        if ( date ) {
            return {
                date,
            };
        }

        const item = parser.parseItem( value, { "bare": true } );
        if ( !item?.value ) return;

        return {
            "etag": item.value,
        };
    }
}
