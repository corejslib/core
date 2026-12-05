import Header from "#lib/http/headers/header";
import { decodeString, encodeString } from "#lib/http/headers/utils";
import { isPlainObject } from "#lib/utils";

const NAME = "content-type";

export default class ContentTypeHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get type () {
        return this._getField( "type" );
    }

    get charset () {
        return this._getField( "charset" );
    }

    get boundary () {
        return this._getField( "boundary" );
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
        const item = parser.parseItem( value );
        if ( !item ) return;

        // media type is case-insensitive
        const type = decodeString( item.value ).toLowerCase();
        if ( !type ) return;

        return {
            type,
            "charset": item.parameters.charset == null
                ? undefined
                : decodeString( item.parameters.charset ).toLowerCase() || undefined,
            "boundary": item.parameters.boundary == null
                ? undefined
                : decodeString( item.parameters.boundary ) || undefined,
        };
    }

    _build ( fields ) {
        const values = [];

        if ( !fields.type ) return;

        values.push( fields.type );

        if ( fields.charset ) {
            values.push( "charset=" + fields.charset );
        }

        if ( fields.boundary ) {

            // boundary can contain characters, that are not allowed in the token
            values.push( "boundary=" + encodeString( fields.boundary ) );
        }

        return values.join( "; " );
    }
}
