const IDENTIFIER = String.raw`(?:0|[1-9]\d*|\d*[A-Za-z\-][\dA-Za-z\-]*)`;

const REGEXP = new RegExp(
    String.raw`^` + //
        String.raw`v?` +
        String.raw`(?<major>0|[1-9]\d*)` +
        String.raw`(?:\.(?<minor>0|[1-9]\d*))?` +
        String.raw`(?:\.(?<patch>0|[1-9]\d*))?` +
        String.raw`(?:-(?<preRelease>${ IDENTIFIER }(?:\.${ IDENTIFIER })*))?` +
        String.raw`(?:\+(?<build>[\dA-Za-z\-]+(?:\.[\dA-Za-z\-]+)*))?` +
        String.raw`$`,
    "v"
);

function throwParsingError ( version ) {
    throw new Error( `Semantic version is not valid: "${ version }"` );
}

function parseNumber ( value, version ) {
    const number = Number( value );

    if ( !Number.isSafeInteger( number ) ) {
        throwParsingError( version );
    }

    return number;
}

export default class SemanticVersion {
    #majorNumber;
    #minorNumber;
    #patchNumber;
    #preRelease;
    #preReleaseTags;
    #preReleaseTag;
    #preReleaseNumber;
    #build;
    #stableVersion;
    #version;

    constructor ( version, { build } = {} ) {
        const match = REGEXP.exec( String( version ) );

        if ( !match ) {
            throwParsingError( version );
        }

        this.#majorNumber = parseNumber( match.groups.major, version );
        this.#minorNumber = parseNumber( match.groups.minor ?? "0", version );
        this.#patchNumber = parseNumber( match.groups.patch ?? "0", version );

        if ( match.groups.preRelease ) {
            const tags = match.groups.preRelease.split( "." );

            for ( let n = 0; n < tags.length; n++ ) {
                if ( /^\d+$/v.test( tags[ n ] ) ) {
                    tags[ n ] = parseNumber( tags[ n ], version );
                }
            }

            this.#preRelease = match.groups.preRelease;
            this.#preReleaseTags = tags;
        }

        if ( build !== false && match.groups.build ) {
            this.#build = match.groups.build;
        }
    }

    // static
    static new ( version, { build } = {} ) {
        if ( version instanceof this && ( build !== false || !version.build ) ) {
            return version;
        }
        else {
            return new this( version, { build } );
        }
    }

    static isValid ( version ) {
        try {
            this.new( version );

            return true;
        }
        catch {
            return false;
        }
    }

    static get compare () {
        return ( a, b ) => this.new( a ).compare( b );
    }

    static get initialVersion () {
        return new this( "0" );
    }

    // properties
    get isInitialVersion () {
        return Boolean( !this.majorNumber && !this.minorNumber && !this.patchNumber );
    }

    get isMajor () {
        return Boolean( this.majorNumber && !this.minorNumber && !this.patchNumber );
    }

    get isMinor () {
        return Boolean( this.minorNumber && !this.patchNumber );
    }

    get isPatch () {
        return Boolean( this.patchNumber || ( !this.majorNumber && !this.minorNumber ) );
    }

    get isStableRelease () {
        return !this.isPreRelease;
    }

    get isPreRelease () {
        return Boolean( this.preRelease );
    }

    get majorNumber () {
        return this.#majorNumber;
    }

    get minorNumber () {
        return this.#minorNumber;
    }

    get patchNumber () {
        return this.#patchNumber;
    }

    get preRelease () {
        return this.#preRelease;
    }

    get preReleaseTag () {
        if ( this.#preReleaseTag === undefined ) {
            this.#preReleaseTag = null;

            if ( this.preReleaseNumber != null ) {
                if ( typeof this.#preReleaseTags?.at( -2 ) === "string" ) {
                    this.#preReleaseTag = this.#preReleaseTags.at( -2 );
                }
            }
            else if ( typeof this.#preReleaseTags?.at( -1 ) === "string" ) {
                this.#preReleaseTag = this.#preReleaseTags.at( -1 );
            }
        }

        return this.#preReleaseTag;
    }

    get preReleaseNumber () {
        if ( this.#preReleaseNumber === undefined ) {
            this.#preReleaseNumber = null;

            if ( typeof this.#preReleaseTags?.at( -1 ) === "number" ) {
                this.#preReleaseNumber = this.#preReleaseTags.at( -1 );
            }
        }

        return this.#preReleaseNumber;
    }

    get build () {
        return this.#build;
    }

    get stableVersion () {
        if ( !this.#stableVersion ) {
            if ( this.isPreRelease ) {
                this.#stableVersion = new this.constructor( `${ this.#majorNumber }.${ this.#minorNumber }.${ this.#patchNumber }` );
            }
            else {
                this.#stableVersion = this;
            }
        }

        return this.#stableVersion;
    }

    get version () {
        if ( this.#version == null ) {
            this.#version = `${ this.#majorNumber }.${ this.#minorNumber }.${ this.#patchNumber }`;

            if ( this.#preRelease ) {
                this.#version += `-${ this.#preRelease }`;
            }

            if ( this.#build ) {
                this.#version += `+${ this.#build }`;
            }
        }

        return this.#version;
    }

    get versionString () {
        return "v" + this.toString();
    }

    // public
    toString () {
        return this.version;
    }

    toJSON () {
        return this.toString();
    }

    increment ( type, { preReleaseTag, defaultPreReleaseTag, stable } = {} ) {
        if ( type !== "major" && type !== "minor" && type !== "patch" ) {
            throw new Error( "Increment type is not valid" );
        }

        let version, preReleaseTagRequired;

        // 0.x.y -> 1.0.0, ignored if major is not 0
        if ( stable && this.majorNumber === 0 ) {
            version = "1.0.0";
            preReleaseTagRequired = this.isPreRelease;
        }
        else {
            [ version, preReleaseTagRequired ] = this.#getNextVersion( type );
        }

        if ( this.isPreRelease ) {
            if ( preReleaseTag !== false ) {
                if ( preReleaseTagRequired ) {
                    preReleaseTag ||= defaultPreReleaseTag;

                    if ( !preReleaseTag ) {
                        throw new Error( "Pre-release tag is required" );
                    }
                }

                if ( preReleaseTag && ( preReleaseTagRequired || preReleaseTag !== this.preReleaseTag ) ) {
                    version += `-${ preReleaseTag }.0`;
                }
                else {
                    version += "-" + this.#continuePreRelease();
                }
            }
        }
        else if ( preReleaseTag ) {
            version += `-${ preReleaseTag }.0`;
        }

        version = this.constructor.new( version );

        if ( this.gte( version ) ) {
            throw new Error( `New version "${ version }" should be greater than old version "${ this }"` );
        }

        return version;
    }

    compare ( version ) {
        version = this.constructor.new( version );

        if ( this.majorNumber < version.majorNumber ) {
            return -1;
        }
        else if ( this.majorNumber > version.majorNumber ) {
            return 1;
        }
        else if ( this.minorNumber < version.minorNumber ) {
            return -1;
        }
        else if ( this.minorNumber > version.minorNumber ) {
            return 1;
        }
        else if ( this.patchNumber < version.patchNumber ) {
            return -1;
        }
        else if ( this.patchNumber > version.patchNumber ) {
            return 1;
        }
        else {
            return this.#comparePreRelease( version );
        }
    }

    eq ( version ) {
        return this.compare( version ) === 0;
    }

    ne ( version ) {
        return this.compare( version ) !== 0;
    }

    lt ( version ) {
        return this.compare( version ) < 0;
    }

    lte ( version ) {
        return this.compare( version ) <= 0;
    }

    gt ( version ) {
        return this.compare( version ) > 0;
    }

    gte ( version ) {
        return this.compare( version ) >= 0;
    }

    [ Symbol.for( "nodejs.util.inspect.custom" ) ] ( depth, options, inspect ) {
        const spec = {
            "version": this.version,
        };

        return `${ this.constructor.name }: ${ inspect( spec, options ) }`;
    }

    // private

    // returns [ version, preReleaseTagRequired ]
    #getNextVersion ( type ) {

        // major 0: major works as minor, minor and patch work as patch
        if ( this.majorNumber === 0 ) {
            type = type === "major"
                ? "minor"
                : "patch";

            // 0.0.1-pre: nothing is released yet, any increment continues the pre-release
            if ( this.minorNumber === 0 && this.patchNumber === 1 && this.isPreRelease ) {
                return [ this.stableVersion.version, false ];
            }
        }

        if ( type === "major" ) {
            if ( this.isMajor && this.isPreRelease ) {
                return [ this.stableVersion.version, false ];
            }
            else {
                return [ `${ this.majorNumber + 1 }.0.0`, this.isPreRelease ];
            }
        }
        else if ( type === "minor" ) {
            if ( this.isPreRelease && ( this.isMajor || this.isMinor ) ) {
                return [ this.stableVersion.version, false ];
            }
            else {
                return [ `${ this.majorNumber }.${ this.minorNumber + 1 }.0`, this.isPreRelease ];
            }
        }
        else if ( this.isPreRelease ) {
            return [ this.stableVersion.version, false ];
        }
        else {
            return [ `${ this.majorNumber }.${ this.minorNumber }.${ this.patchNumber + 1 }`, false ];
        }
    }

    #continuePreRelease () {
        if ( this.preReleaseNumber != null ) {
            return [ ...this.#preReleaseTags.slice( 0, -1 ), this.preReleaseNumber + 1 ].join( "." );
        }
        else {
            return this.#preRelease + ".0";
        }
    }

    #comparePreRelease ( version ) {
        const a = this.#preReleaseTags,
            b = version.#preReleaseTags;

        if ( !a ) {
            return b
                ? 1
                : 0;
        }
        else if ( !b ) {
            return -1;
        }

        const length = Math.min( a.length, b.length );

        for ( let n = 0; n < length; n++ ) {
            const x = a[ n ],
                y = b[ n ];

            if ( x !== y ) {
                const xIsNumber = typeof x === "number",
                    yIsNumber = typeof y === "number";

                if ( xIsNumber && yIsNumber ) {
                    return x < y
                        ? -1
                        : 1;
                }
                else if ( xIsNumber ) {
                    return -1;
                }
                else if ( yIsNumber ) {
                    return 1;
                }
                else {
                    return x < y
                        ? -1
                        : 1;
                }
            }
        }

        return Math.sign( a.length - b.length );
    }
}
