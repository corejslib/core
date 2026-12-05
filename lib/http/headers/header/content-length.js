import Header from "#lib/http/headers/header";

const NAME = "content-length";

export default class ContentLengthHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get bytes () {
        return this._getField( "bytes" );
    }

    // protected
    _parse ( value, parser ) {
        value = value.trim();

        // only digits are allowed: Number() accepts "", "0x10", "1e3", "+5"
        if ( !/^\d+$/v.test( value ) ) return;

        const bytes = Number( value );

        if ( Number.isSafeInteger( bytes ) ) {
            return {
                bytes,
            };
        }
    }
}
