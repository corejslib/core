import * as jsyaml from "js-yaml";
import ejs from "#lib/ejs";
import Locale from "#lib/locale";

const SCHEMAS = {};

// public
export function toYaml ( data, { yaml11, locale, ejs, indent, lineWidth, readable = true, flowLevel, sortKeys, seqNoIndent, seqInlineFirst, noRefs } = {} ) {
    return jsyaml.dump( data, {
        "indent": indent || 2,
        "lineWidth": lineWidth || -1,
        "flowLevel": flowLevel ?? -1,
        "flowBracketPadding": !!readable,
        "flowSkipCommaSpace": !readable,
        "flowSkipColonSpace": !readable,
        "sortKeys": sortKeys ?? false,
        "seqNoIndent": seqNoIndent ?? false,
        "seqInlineFirst": seqInlineFirst ?? true,
        "quoteStyle": "double",
        "forceQuotes": false,
        "quoteFlowKeys": false,
        "noRefs": noRefs ?? false,
        "tagBeforeAnchor": false,
        "schema": buildSchema( yaml11, locale, ejs ),
    } );
}

export function fromYaml ( buffer, { yaml11, locale, ejs, all } = {} ) {
    const config = jsyaml.loadAll( buffer, {
        "schema": buildSchema( yaml11, locale, ejs ),
    } );

    if ( all ) {
        return config;
    }
    else {
        return config[ 0 ];
    }
}

// private
function buildSchema ( yaml11, locale, ejsConstructor ) {
    locale ||= Locale.default;
    ejsConstructor ||= ejs;

    var cacheId, schema;

    if ( locale === Locale.default && ejsConstructor === ejs ) {
        cacheId = yaml11
            ? "yaml11"
            : "core";

        schema = SCHEMAS[ cacheId ];

        if ( schema ) return schema;
    }

    const baseSchema = yaml11
        ? jsyaml.YAML11_SCHEMA
        : jsyaml.CORE_SCHEMA;

    schema = baseSchema.withTags(

        // null
        {
            ...jsyaml.nullCoreTag,
            "represent": () => "~",
        },

        // l10n
        jsyaml.defineScalarTag( "!l10n", {
            identify ( value ) {
                return false;
            },

            resolve ( data ) {
                if ( !data || typeof data !== "string" ) {
                    return jsyaml.NOT_RESOLVED;
                }
                else {
                    return locale.l10n( data );
                }
            },
        } ),

        jsyaml.defineSequenceTag( "!l10n", {
            identify ( value ) {
                return false;
            },

            create ( tagName ) {
                return [];
            },

            addItem ( container, item ) {
                container.push( item );
            },

            finalize ( container ) {
                if ( !container[ 0 ] || typeof container[ 0 ] !== "string" ) throw new Error( "!l10n params are not valid" );

                if ( container[ 1 ] !== undefined && typeof container[ 1 ] !== "string" ) throw new Error( "!l10n params are not valid" );

                if ( container[ 2 ] !== undefined && typeof container[ 2 ] !== "number" ) throw new Error( "!l10n params are not valid" );

                return locale.l10n( ...container );
            },
        } ),

        // l10nt
        jsyaml.defineScalarTag( "!l10nt", {
            identify ( value ) {
                return false;
            },

            resolve ( data ) {
                return locale.l10nt( data );
            },
        } ),

        jsyaml.defineSequenceTag( "!l10nt", {
            identify ( value ) {
                return false;
            },

            create ( tagName ) {
                return [];
            },

            addItem ( container, item ) {
                container.push( item );
            },

            finalize ( container ) {
                return locale.l10nt( ...container );
            },
        } ),

        // ejs
        jsyaml.defineScalarTag( "!ejs", {
            identify ( value ) {
                return false;
            },

            resolve ( data ) {
                if ( !data || typeof data !== "string" ) {
                    return jsyaml.NOT_RESOLVED;
                }
                else {
                    return ejsConstructor( data );
                }
            },
        } )
    );

    // cache schema
    if ( cacheId ) {
        SCHEMAS[ cacheId ] = schema;
    }

    return schema;
}
