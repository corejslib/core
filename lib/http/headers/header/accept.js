import Header from "#lib/http/headers/header";
import { decodeNumber } from "#lib/http/headers/utils";

const NAME = "accept";

export default class AcceptHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get contentTypes () {
        return this._getField( "contentTypes" );
    }

    // content types with "q=0", they are explicitly not acceptable, even if "*/*" is present
    get rejectedContentTypes () {
        return this._getField( "rejectedContentTypes" );
    }

    // protected
    _parse ( value, parser ) {
        const list = parser.parseList( value );
        if ( !list ) return;

        const items = list.map( item => ( {
            "contentType": item.value.toLowerCase(),
            "q": decodeNumber( item.parameters.q ) ?? 1,
        } ) );

        items.sort( ( a, b ) => b.q - a.q );

        const contentTypes = new Set(),
            rejectedContentTypes = new Set();

        for ( const item of items ) {
            if ( item.q > 0 ) {
                contentTypes.add( item.contentType );
            }
            else {
                rejectedContentTypes.add( item.contentType );
            }
        }

        return {
            contentTypes,
            rejectedContentTypes,
        };
    }
}
