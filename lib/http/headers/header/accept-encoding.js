import Header from "#lib/http/headers/header";
import { decodeNumber } from "#lib/http/headers/utils";

const NAME = "accept-encoding";

export default class AcceptEncodingHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get encodings () {
        return this._getField( "encodings" );
    }

    // encodings with "q=0", they are explicitly not acceptable, even if "*" is present
    get rejectedEncodings () {
        return this._getField( "rejectedEncodings" );
    }

    // protected
    _parse ( value, parser ) {
        const list = parser.parseList( value );
        if ( !list ) return;

        const items = list.map( item => {
            return {
                "encoding": item.value.toLowerCase(),
                "q": decodeNumber( item.parameters.q ) ?? 1,
            };
        } );

        items.sort( ( a, b ) => b.q - a.q );

        const encodings = new Set(),
            rejectedEncodings = new Set();

        for ( const item of items ) {
            if ( item.q > 0 ) {
                encodings.add( item.encoding );
            }
            else {
                rejectedEncodings.add( item.encoding );
            }
        }

        return {
            encodings,
            rejectedEncodings,
        };
    }
}
