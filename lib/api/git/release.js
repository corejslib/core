import SemanticVersion from "#lib/semantic-version";

export default class GitRelease extends SemanticVersion {
    #isReleased;
    #date;

    constructor ( version, { date } = {} ) {
        super( version );

        if ( date ) {
            this.#isReleased = true;
            this.#date = Temporal.Instant.from( date );
        }
        else {
            this.#isReleased = false;
            this.#date = Temporal.Now.instant();
        }
    }

    // properties
    get isReleased () {
        return this.#isReleased;
    }

    get date () {
        return this.#date;
    }

    get changelogDate () {
        return this.#date.toString().slice( 0, 10 );
    }

    // public
    toChangelogString ( { release = true, markdown } = {} ) {
        const inlineCode = markdown
                ? "`"
                : "",
            date = this.#isReleased || release
                ? this.changelogDate
                : "unreleased";

        return `${ inlineCode }${ this.versionString }${ inlineCode } (${ date })`;
    }

    [ Symbol.for( "nodejs.util.inspect.custom" ) ] ( depth, options, inspect ) {
        const spec = {
            "version": this.versionString,
            "date": this.#date,
        };

        return `${ this.constructor.name }: ${ inspect( spec, options ) }`;
    }
}
