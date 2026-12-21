// semver identifier: numeric without leading zeros, or alphanumeric (with at least one letter or hyphen)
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

    // numbers above MAX_SAFE_INTEGER lose precision and break comparison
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

        // pre-release
        if ( match.groups.preRelease ) {
            const tags = match.groups.preRelease.split( "." );

            for ( let n = 0; n < tags.length; n++ ) {
                const tag = tags[ n ];

                // numeric tag (leading zeros are already rejected by the regexp)
                if ( /^\d+$/v.test( tag ) ) {
                    tags[ n ] = parseNumber( tag, version );
                }
            }

            this.#preRelease = match.groups.preRelease;
            this.#preReleaseTags = tags;
        }

        // build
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

    increment ( type, { preReleaseTag, defaultPreReleaseTag } = {} ) {
        let version, preReleaseTagRequired;

        // major changed
        if ( type === "major" ) {

            // major-pre + major = major
            if ( this.isMajor && this.isPreRelease ) {
                version = this.stableVersion.version;
            }

            // major + major = major + 1
            else {
                version = `${ this.majorNumber + 1 }.0.0`;

                if ( this.isPreRelease ) {
                    preReleaseTagRequired = true;
                }
            }
        }

        // minor changes
        else if ( type === "minor" ) {

            // major + minor
            if ( this.isMajor ) {

                // 1.0.0-a.0 + 0.1.0 = 1.0.0-a.1
                if ( this.isPreRelease ) {
                    version = this.stableVersion.version;
                }

                // 1.0.0 + 0.1.0 = 1.1.0
                else {
                    version = `${ this.majorNumber }.1.0`;
                }
            }

            // minor + minor
            else if ( this.isMinor ) {

                // 1.1.0-a.0 + 0.1.0 = 1.1.0-a.1
                if ( this.isPreRelease ) {
                    version = this.stableVersion.version;
                }

                // 1.1.0 + 0.1.0 = 1.2.0
                else {
                    version = `${ this.majorNumber }.${ this.minorNumber + 1 }.0`;
                }
            }

            // minor + patch
            else if ( this.isPatch ) {

                // 1.1.1-a.0 + 0.1.0 = 1.2.0-a.0
                if ( this.isPreRelease ) {
                    version = `${ this.majorNumber }.${ this.minorNumber + 1 }.0`;

                    preReleaseTagRequired = true;
                }

                // 1.1.1 + 0.1.0 = 1.2.0
                else {
                    version = `${ this.majorNumber }.${ this.minorNumber + 1 }.0`;
                }
            }
        }

        // patch changes
        else if ( type === "patch" ) {

            // major + patch
            if ( this.isMajor ) {

                // 1.0.0-a.0 + 0.0.1 = 1.0.0-a.1
                if ( this.isPreRelease ) {
                    version = this.stableVersion.version;
                }

                // 1.0.0 + 0.0.1 = 1.0.1
                else {
                    version = `${ this.majorNumber }.0.1`;
                }
            }

            // minor + patch
            else if ( this.isMinor ) {

                // 1.1.0-a.0 + 0.0.1 = 1.1.0-a.1
                if ( this.isPreRelease ) {
                    version = this.stableVersion.version;
                }

                // 1.1.0 + 0.0.1 = 1.1.1
                else {
                    version = `${ this.majorNumber }.${ this.minorNumber }.1`;
                }
            }

            // patch + patch
            else if ( this.isPatch ) {

                // 1.1.1-a.0 + 0.0.1 = 1.1.1-a.1
                if ( this.isPreRelease ) {
                    version = this.stableVersion.version;
                }

                // 1.1.1 + 0.0.1 = 1.1.2
                else {
                    version = `${ this.majorNumber }.${ this.minorNumber }.${ this.patchNumber + 1 }`;
                }
            }
        }

        // type error
        else {
            throw new Error( "Increment type is not valid" );
        }

        // pre-release
        if ( this.isPreRelease ) {
            if ( preReleaseTag !== false ) {

                // preRelease is required
                if ( preReleaseTagRequired ) {
                    preReleaseTag ||= defaultPreReleaseTag;

                    if ( !preReleaseTag ) {
                        throw new Error( "Pre-release tag is required" );
                    }
                }

                // start new pre-release
                if ( preReleaseTag && ( preReleaseTagRequired || preReleaseTag !== this.preReleaseTag ) ) {
                    version += `-${ preReleaseTag }.0`;
                }

                // continue current pre-release
                else {
                    version += "-" + this.#continuePreRelease();
                }
            }
        }

        // stable
        else {

            // stable + pre-release = stable-pre.0
            if ( preReleaseTag ) {
                version += `-${ preReleaseTag }.0`;
            }
        }

        version = this.constructor.new( version );

        // check, that new version > old version (required to compare pre-releases)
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
    #continuePreRelease () {

        // a.0 -> a.1, a.b.1 -> a.b.2, 5 -> 6
        if ( this.preReleaseNumber != null ) {
            return [ ...this.#preReleaseTags.slice( 0, -1 ), this.preReleaseNumber + 1 ].join( "." );
        }

        // a -> a.0
        else {
            return this.#preRelease + ".0";
        }
    }

    #comparePreRelease ( version ) {
        const a = this.#preReleaseTags,
            b = version.#preReleaseTags;

        // version without pre-release has higher precedence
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

                // identifiers consisting of only digits are compared numerically
                if ( xIsNumber && yIsNumber ) {
                    return x < y
                        ? -1
                        : 1;
                }

                // numeric identifiers always have lower precedence than non-numeric identifiers
                else if ( xIsNumber ) {
                    return -1;
                }
                else if ( yIsNumber ) {
                    return 1;
                }

                // identifiers with letters or hyphens are compared lexically in ASCII sort order
                else {
                    return x < y
                        ? -1
                        : 1;
                }
            }
        }

        // a larger set of pre-release fields has a higher precedence
        // than a smaller set, if all of the preceding identifiers are equal
        return Math.sign( a.length - b.length );
    }
}
