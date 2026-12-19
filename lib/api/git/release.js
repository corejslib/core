import SemanticVersion from "#lib/semantic-version";

export default class GitRelease extends SemanticVersion {
    #date;
    #isReleased;

    constructor ( version, { date } = {} ) {
        super( version );

        if ( date ) {
            this.#date = Temporal.Instant.from( date );
            this.#isReleased = true;
        }
        else {
            this.#date = Temporal.Now.instant();
            this.#isReleased = false;
        }
    }

    // properties
    get date () {
        return this.#date;
    }

    get changelogDate () {
        return this.#date.toString().slice( 0, 10 );
    }

    get isReleased () {
        return this.#isReleased;
    }

    // public
    [ Symbol.for( "nodejs.util.inspect.custom" ) ] ( depth, options, inspect ) {
        const spec = {
            "version": this.versionString,
            "date": this.#date,
        };

        return `${ this.constructor.name }: ${ inspect( spec, options ) }`;
    }
}
