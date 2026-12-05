import Header from "#lib/http/headers/header";
import Range from "#lib/range";
import { isPlainObject } from "#lib/utils";

const NAME = "content-range";

export default class ContentRangeHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get range () {
        return this._getField( "range" );
    }

    get length () {
        return this._getField( "length" );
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

        // "bytes start-end/length", "bytes start-end/*", "bytes */length" (unsatisfied range)
        const match = value.match( /^\s*bytes\s+(?:(?<start>\d+)-(?<end>\d+)|\*)\/(?<length>\d+|\*)\s*$/iv );
        if ( !match ) return;

        const length = match.groups.length === "*"
            ? undefined
            : Number( match.groups.length );

        if ( length !== undefined && !Number.isSafeInteger( length ) ) return;

        // unsatisfied range
        if ( match.groups.start == null ) {
            if ( length === undefined ) return;

            return {
                "range": undefined,
                length,
            };
        }

        const start = Number( match.groups.start ),
            end = Number( match.groups.end );

        if ( !Number.isSafeInteger( start ) || !Number.isSafeInteger( end ) ) return;

        try {
            return {
                "range": new Range( {
                    start,
                    end,
                    "contentLength": length,
                    "inclusive": true,
                    "satisfiable": true,
                    "strictBoundaries": true,
                } ),
                length,
            };
        }
        catch {}
    }

    _build ( fields ) {
        if ( fields.range ) {
            return Range.new( fields.range ).toContentRangeHeader();
        }

        // unsatisfied range
        else if ( fields.length != null ) {
            return `bytes */${ fields.length }`;
        }
    }
}
