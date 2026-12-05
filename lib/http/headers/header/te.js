import Header from "#lib/http/headers/header";
import { decodeNumber } from "#lib/http/headers/utils";

const NAME = "te";

export default class TeHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get encodings () {
        return this._getField( "encodings" );
    }

    get trailers () {
        return this._getField( "trailers" );
    }

    // encodings with "q=0", they are explicitly not acceptable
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

        const fields = {
            "encodings": new Set(),
            "rejectedEncodings": new Set(),
            "trailers": undefined,
        };

        for ( const item of items ) {
            if ( item.q > 0 ) {
                fields.encodings.add( item.encoding );
            }
            else {
                fields.rejectedEncodings.add( item.encoding );
            }
        }

        if ( fields.encodings.has( "trailers" ) ) {
            fields.encodings.delete( "trailers" );

            fields.trailers = true;
        }

        return fields;
    }
}
