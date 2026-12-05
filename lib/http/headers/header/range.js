import Header from "#lib/http/headers/header";
import Range from "#lib/range";
import Ranges from "#lib/ranges";
import { isPlainObject } from "#lib/utils";

const NAME = "range";

export default class RangeHeader extends Header {

    // static
    static get headerName () {
        return NAME;
    }

    // properties
    get ranges () {
        return this._getField( "ranges" );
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
        const match = value.match( /^\s*bytes\s*=\s*/iv );
        if ( !match ) return;

        value = value.slice( match[ 0 ].length ).trim();

        // empty list elements must be accepted: "bytes=0-1,,2-3"
        const list = value.split( /\s*,\s*/v ).filter( item => item ),
            ranges = [];

        if ( !list.length ) return;

        for ( const item of list ) {

            // "start-end", "start-", "-suffix"
            const itemMatch = item.match( /^(?:(?<start>\d+)-(?<end>\d*)|(?<suffix>-\d+))$/v );
            if ( !itemMatch ) return;

            const startValue = itemMatch.groups.start ?? itemMatch.groups.suffix,
                endValue = itemMatch.groups.end,
                start = Number( startValue ),
                end = endValue
                    ? Number( endValue )
                    : undefined;

            // numbers must be exact, otherwise range boundaries will be incorrect
            if ( !Number.isSafeInteger( start ) ) return;
            if ( end !== undefined && !Number.isSafeInteger( end ) ) return;

            // "-0" is not satisfiable suffix range, but "-0 < 0" is false and it will be treated as "0-" (whole content)
            if ( Object.is( start, -0 ) ) return;

            try {
                ranges.push(
                    new Range( {
                        start,
                        end,
                        "inclusive": true,
                        "satisfiable": true,
                    } )
                );
            }
            catch {
                return;
            }
        }

        return {
            "ranges": new Ranges( ranges ),
        };
    }

    _build ( fields ) {
        if ( !fields.ranges ) return;

        return Ranges.new( fields.ranges ).toRangeHeader();
    }
}
