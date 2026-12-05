import Header from "#lib/http/headers/header";

const NAME = "accept-ranges";

export default class AcceptRangesHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get isRangesAccepted () {
        return this.ranges === "bytes";
    }

    get ranges () {
        return this._getField( "ranges" );
    }

    // protected
    _parse ( value, parser ) {

        // "Accept-Ranges: bytes, other", range units are case-insensitive
        const list = parser.parseList( value, { "bare": true } );
        if ( !list ) return;

        const units = new Set( list.map( item => item.value.toLowerCase() ) );

        if ( units.has( "bytes" ) ) {
            return {
                "ranges": "bytes",
            };
        }
        else if ( units.has( "none" ) ) {
            return {
                "ranges": "none",
            };
        }
    }
}
