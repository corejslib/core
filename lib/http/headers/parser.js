export default class Parser {

    // public
    parseList ( string, { bare } = {} ) {
        const list = this.#split( string, "," );
        if ( !list ) return;

        const items = [];

        for ( const value of list ) {
            const item = this.#parseItem( value, { bare } );
            if ( !item ) return;

            items.push( item );
        }

        return items;
    }

    parseDictionary ( string, { bare, semicolon } = {} ) {

        // null prototype: keys come from untrusted input ("__proto__" must be a regular key)
        const items = Object.create( null );

        if ( semicolon ) bare = true;

        const list = this.#split( string, semicolon
            ? ";"
            : "," );
        if ( !list ) return;

        for ( const value of list ) {
            const item = this.#parseItem( value, { bare } );
            if ( !item ) return;

            const keyValue = this.#parseKeyValue( item.value );
            if ( !keyValue ) continue;

            items[ keyValue.key ] = {
                "key": keyValue.key,
                "value": keyValue.value,
                "parameters": item.parameters,
            };
        }

        return items;
    }

    parseItem ( string, { bare } = {} ) {
        const list = this.parseList( string, { bare } );
        if ( !list ) return;

        return list[ 0 ];
    }

    // private
    #split ( string, separator, { keepEmpty } = {} ) {
        if ( typeof string !== "string" ) return;

        const values = [];

        let quoted = false,
            index = 0;

        const push = end => {
            const value = string.slice( index, end ).trim();

            if ( value || keepEmpty ) values.push( value );
        };

        for ( let n = 0; n < string.length; n++ ) {
            const char = string[ n ];

            if ( char === '"' ) {
                quoted = !quoted;
            }
            else if ( char === "\\" ) {
                if ( quoted ) {
                    const next = string[ n + 1 ];

                    // skip escaped character
                    if ( next === "\\" || next === '"' ) n++;
                }
            }
            else if ( char === separator ) {
                if ( !quoted ) {
                    push( n );

                    index = n + 1;
                }
            }
        }

        // unterminated quoted string
        if ( quoted ) return;

        push( string.length );

        return values;
    }

    #parseItem ( string, { bare } = {} ) {
        if ( bare ) {
            return {
                "value": string,
                "parameters": Object.create( null ),
            };
        }

        // empty segments must be kept, otherwise "; a=b" would turn the first parameter into the value
        const parts = this.#split( string, ";", { "keepEmpty": true } );

        // parse error or empty value
        if ( !parts?.[ 0 ] ) return;

        const item = {
            "value": parts[ 0 ],
            "parameters": Object.create( null ),
        };

        for ( let n = 1; n < parts.length; n++ ) {
            const parameter = this.#parseKeyValue( parts[ n ] );
            if ( !parameter ) continue;

            item.parameters[ parameter.key ] = parameter.value;
        }

        return item;
    }

    #parseKeyValue ( string ) {
        const idx = string.indexOf( "=" ),
            key = ( idx < 0
                ? string
                : string.slice( 0, idx ) ).trim().toLowerCase();

        // empty key
        if ( !key ) return;

        return {
            "key": key,
            "value": idx < 0
                ? undefined
                : string.slice( idx + 1 ).trim(),
        };
    }
}
