import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import env from "#browser/env";
import { readConfig, readConfigSync } from "#lib/config";
import { pathExists } from "#lib/fs";
import { mergeObjects } from "#lib/utils";

// NOTE: https://specifications.freedesktop.org/basedir-spec/latest/#variables

const USER_INFO = os.userInfo(),
    USER_ENV_LOCATION = "corejslib";

class Env extends env.constructor {
    #root;
    #userEnv;
    #package;
    #buildVersion;
    #tmpdir;
    #isDocker;

    // properties
    get mode () {
        return super.mode;
    }

    get isBrowser () {
        return false;
    }

    get rootDir () {
        if ( this.#root == null ) {
            const root = fs.realpathSync( globalThis[ Symbol.for( "mainThreadArgv1" ) ] || process.argv[ 1 ] || process.cwd() ),
                idx = root.indexOf( path.sep + "node_modules" + path.sep );

            if ( idx >= 0 ) {
                this.#root = this.findPackageRoot( root.slice( 0, idx ) );
            }

            this.#root ||= this.findPackageRoot( root ) || "";
        }

        return this.#root;
    }

    get package () {
        this.#package ||= JSON.parse( fs.readFileSync( this.rootDir + "/package.json" ) );

        return this.#package;
    }

    get tmpdir () {
        this.#tmpdir ??= os.tmpdir();

        return this.#tmpdir;
    }

    get isDocker () {
        if ( this.#isDocker == null ) {
            if ( process.platform !== "linux" ) {
                this.#isDocker = false;
            }
            else {
                try {
                    if ( fs.statSync( "/.dockerenv" ) ) {
                        this.#isDocker = true;
                    }
                }
                catch {
                    this.#isDocker = false;
                }

                if ( !this.#isDocker ) {
                    try {
                        this.#isDocker = fs.readFileSync( "/proc/self/cgroup", "utf8" ).includes( "docker" );
                    }
                    catch {
                        this.#isDocker = false;
                    }
                }

                if ( !this.#isDocker ) {
                    try {
                        this.#isDocker = fs.readFileSync( "/proc/self/mountinfo", "utf8" ).includes( "/docker/containers/" );
                    }
                    catch {
                        this.#isDocker = false;
                    }
                }
            }
        }

        return this.#isDocker;
    }

    // public
    setMode ( value ) {
        process.env.NODE_ENV = value || "production";

        return this;
    }

    async loadEnv ( { location, name, mode, defaultConfig, mergeEnv = true, envPrefix = "APP_", overwriteEnv, interpolateEnv = true, locale } = {} ) {
        location ||= this.rootDir;

        const configs = [],
            configPrefix = "env",
            nameSuffix = name
                ? `.${ name }`
                : "",
            modeSuffix = mode === false
                ? ""
                : `.${ this.mode }`,
            files = new Set( [

                //
                `${ configPrefix }.yaml`,
                `${ configPrefix }.local.yaml`,

                `${ configPrefix }${ nameSuffix }.yaml`,
                `${ configPrefix }${ nameSuffix }.local.yaml`,

                `${ configPrefix }${ modeSuffix }.yaml`,
                `${ configPrefix }${ modeSuffix }.local.yaml`,

                `${ configPrefix }${ nameSuffix }${ modeSuffix }.yaml`,
                `${ configPrefix }${ nameSuffix }${ modeSuffix }.local.yaml`,
            ] );

        // add default config
        if ( defaultConfig ) configs.add( defaultConfig );

        // load configs
        for ( const file of files ) {
            if ( !( await pathExists( location + "/" + file ) ) ) continue;

            const config = await readConfig( location + "/" + file, { locale } );

            configs.push( config );
        }

        const config = mergeObjects( {}, ...configs );

        if ( config.env ) {
            if ( mergeEnv ) {
                this.mergeEnv( config.env, {
                    "target": process.env,
                    "prefix": envPrefix,
                    "overwrite": overwriteEnv,
                    "interpolate": interpolateEnv,
                } );
            }
            else {
                config.env = this.mergeEnv( config.env, {
                    "target": {},
                    "interpolate": interpolateEnv,
                } );
            }
        }

        return config;
    }

    loadEnvSync ( { location, name, mode, defaultConfig, mergeEnv = true, envPrefix = "APP_", overwriteEnv, interpolateEnv = true, locale } = {} ) {
        location ||= this.rootDir;

        const configs = [],
            configPrefix = "env",
            nameSuffix = name
                ? `.${ name }`
                : "",
            modeSuffix = mode === false
                ? ""
                : `.${ this.mode }`,
            files = new Set( [

                //
                `${ configPrefix }.yaml`,
                `${ configPrefix }.local.yaml`,

                `${ configPrefix }${ nameSuffix }.yaml`,
                `${ configPrefix }${ nameSuffix }.local.yaml`,

                `${ configPrefix }${ modeSuffix }.yaml`,
                `${ configPrefix }${ modeSuffix }.local.yaml`,

                `${ configPrefix }${ nameSuffix }${ modeSuffix }.yaml`,
                `${ configPrefix }${ nameSuffix }${ modeSuffix }.local.yaml`,
            ] );

        // add default config
        if ( defaultConfig ) configs.add( defaultConfig );

        // load configs
        for ( const file of files ) {
            if ( !fs.existsSync( location + "/" + file ) ) continue;

            const config = readConfigSync( location + "/" + file, { locale } );

            configs.push( config );
        }

        const config = mergeObjects( {}, ...configs );

        if ( config.env ) {
            if ( mergeEnv ) {
                this.mergeEnv( config.env, {
                    "target": process.env,
                    "prefix": envPrefix,
                    "overwrite": overwriteEnv,
                    "interpolate": interpolateEnv,
                } );
            }
            else {
                config.env = this.mergeEnv( config.env, {
                    "target": {},
                    "interpolate": interpolateEnv,
                } );
            }
        }

        return config;
    }

    async loadUserEnv ( { mergeEnv = true, cache = true } = {} ) {
        if ( !this.#userEnv || !cache ) {
            this.#userEnv = await this.loadEnv( {
                "location": this.getConfigDir( USER_ENV_LOCATION ),
                mergeEnv,
                "envPrefix": false,
            } );
        }

        return this.#userEnv;
    }

    loadUserEnvSync ( { mergeEnv = true, cache = true } = {} ) {
        if ( !this.#userEnv || !cache ) {
            this.#userEnv = this.loadEnvSync( {
                "location": this.getConfigDir( USER_ENV_LOCATION ),
                mergeEnv,
                "envPrefix": false,
            } );
        }

        return this.#userEnv;
    }

    getConfigDir ( name ) {
        if ( process.platform === "darwin" ) {
            return path.join( os.homedir(), "Library/Preferences", name );
        }
        else if ( process.platform === "win32" ) {
            return path.join( process.env.APPDATA, name, "Config" );
        }
        else {
            if ( process.env.XDG_CONFIG_HOME ) {
                return path.join( process.env.XDG_CONFIG_HOME, name );
            }
            else {
                return path.join( os.homedir(), ".config", name );
            }
        }
    }

    getDataDir ( name ) {
        if ( process.platform === "darwin" ) {
            return path.join( os.homedir(), "Library/Application Support", name );
        }
        else if ( process.platform === "win32" ) {
            return path.join( process.env.LOCALAPPDATA, name, "Data" );
        }
        else {
            if ( process.env.XDG_DATA_HOME ) {
                return path.join( process.env.XDG_DATA_HOME, name );
            }
            else {
                return path.join( os.homedir(), ".local/share", name );
            }
        }
    }

    getCacheDir ( name ) {
        if ( process.platform === "darwin" ) {
            return path.join( os.homedir(), "Library/Caches", name );
        }
        else if ( process.platform === "win32" ) {
            return path.join( process.env.LOCALAPPDATA, name, "Cache" );
        }
        else {
            if ( process.env.XDG_CACHE_HOME ) {
                return path.join( process.env.XDG_CACHE_HOME, name );
            }
            else {
                return path.join( os.homedir(), ".cache", name );
            }
        }
    }

    getStateDir ( name ) {
        if ( process.platform === "darwin" ) {
            return path.join( os.homedir(), "Library/Logs", name );
        }
        else if ( process.platform === "win32" ) {
            return path.join( process.env.LOCALAPPDATA, name, "Log" );
        }
        else {
            if ( process.env.XDG_STATE_HOME ) {
                return path.join( process.env.XDG_STATE_HOME, name );
            }
            else {
                return path.join( os.homedir(), ".local/state", name );
            }
        }
    }

    getRuntimeDir ( name ) {
        if ( process.platform === "darwin" ) {
            return path.join( os.tmpdir(), name );
        }
        else if ( process.platform === "win32" ) {
            return path.join( process.env.LOCALAPPDATA, "Temp", name );
        }
        else {
            if ( process.env.XDG_RUNTIME_DIR ) {
                return path.join( process.env.XDG_RUNTIME_DIR, name );
            }
            else {
                return path.join( os.tmpdir(), USER_INFO.username, name );
            }
        }
    }

    async getBuildVersion ( dir ) {
        if ( !dir && this.#buildVersion !== undefined ) return this.#buildVersion;

        var buildVersion = super.getBuildVersion();

        if ( buildVersion ) {
            if ( !dir ) this.#buildVersion = buildVersion;
        }
        else {
            const { "default": Git } = await import( "#lib/api/git" );

            const git = new Git( dir || this.rootDir );

            const res = await git.getBuildVersion();

            if ( !res.ok ) {
                console.error( `Unable to get git status: ${ res }` );

                if ( !dir ) this.#buildVersion = null;
            }
            else {
                buildVersion = res.data.version;

                if ( !dir ) this.#buildVersion = buildVersion;
            }
        }

        return buildVersion;
    }

    mergeEnv ( env, { target = process.env, prefix, overwrite, interpolate = true } = {} ) {
        env = this.#prepareEnv( env );
        target = this.#prepareEnv( target );

        for ( const name in env ) {

            // must start with prefix
            if ( prefix && !name.startsWith( prefix ) ) continue;

            // do not overwrite
            if ( !overwrite && Object.hasOwnProperty.call( target, name ) ) continue;

            let value = env[ name ];

            if ( interpolate ) {
                value = value.replaceAll( /(?<!\\)\$\{?(\w+)\}?/gv, ( match, name ) => process.env[ name ] ?? env[ name ] ?? "" );
            }

            // set environment variable
            target[ name ] = value;
        }

        return target;
    }

    isGitRoot ( dir ) {
        dir ||= process.cwd();

        return fs.existsSync( dir + "/.git" );
    }

    isPackageRoot ( dir ) {
        dir ||= process.cwd();

        return fs.existsSync( dir + "/package.json" );
    }

    isGitPackageRoot ( dir ) {
        dir ||= process.cwd();

        return this.isPackageRoot( dir ) && this.isGitRoot( dir );
    }

    findGitRoot ( dir ) {
        dir ||= process.cwd();

        dir = path.normalize( path.resolve( dir ) );

        while ( true ) {
            if ( this.isGitRoot( dir ) ) return dir;

            const dirname = path.dirname( dir );

            if ( dirname === dir ) return;

            dir = dirname;
        }
    }

    findPackageRoot ( dir ) {
        dir ||= process.cwd();

        dir = path.normalize( path.resolve( dir ) );

        while ( true ) {
            if ( this.isPackageRoot( dir ) ) return dir;

            const dirname = path.dirname( dir );

            if ( dirname === dir ) return;

            dir = dirname;
        }
    }

    findGitPackageRoot ( dir ) {
        dir ||= process.cwd();

        dir = path.normalize( path.resolve( dir ) );

        while ( true ) {
            if ( this.isGitPackageRoot( dir ) ) return dir;

            const dirname = path.dirname( dir );

            if ( dirname === dir ) return;

            dir = dirname;
        }
    }

    // private
    #prepareEnv ( env ) {
        if ( env === process.env ) return process.env;

        if ( !env ) return {};

        const tmp = {};

        for ( const name in env ) {
            let value = env[ name ];

            // prepare value
            if ( typeof value !== "string" ) {
                if ( value == null ) {
                    value = "";
                }
                else if ( typeof value === "boolean" ) {
                    value = value
                        ? "true"
                        : "";
                }
                else if ( typeof value === "number" ) {
                    value = String( value );
                }
                else {
                    throw new Error( `Environment variable "${ name }" must be string or number` );
                }
            }

            tmp[ name ] = value;
        }

        return tmp;
    }
}

export default new Env();
