import { glob, pathExists } from "#lib/fs";
import { createTar } from "#lib/tar";

export default Super =>
    class extends ( Super || class {} ) {
        async getImages () {
            return this._doRequest( "GET", "images/json" );
        }

        async pruneImages ( { tagged, until } = {} ) {
            const filters = {};

            if ( tagged ) filters.dangling = [ "false" ];
            if ( until ) filters.until = [ until ];

            return this._doRequest( "POST", "images/prune", {
                "params": {
                    filters,
                },
            } );
        }

        async pushImage ( image, { signal, credentials } ) {
            var tag;

            [ image, tag ] = image.split( ":", 2 );

            return this._doRequest( "POST", `images/${ encodeURIComponent( image ) }/push`, {
                "stream": true,
                signal,
                "params": {
                    tag,
                },
                "registryAuth": this._getImageAuth( image, credentials ),
            } );
        }

        async deleteImage ( image ) {
            return this._doRequest( "DELETE", `images/${ encodeURIComponent( image ) }`, {
                "params": {
                    "force": false,
                    "noprune": false,
                },
            } );
        }

        async tagImage ( image, tag ) {
            const [ repo, repoTag ] = tag.split( ":", 2 );

            return this._doRequest( "POST", `images/${ encodeURIComponent( image ) }/tag`, {
                "params": {
                    repo,
                    "tag": repoTag,
                },
            } );
        }

        // XXX https://github.com/moby/moby/issues/48112
        async buildImage ( context, { signal, credentials, options = {} } = {} ) {
            const files = await glob( "**", {
                "cwd": context,
                "ignoreFile": ".dockerignore",
            } );

            // add mandatory files
            const index = new Set( files );

            // add .dockerignore
            if ( !index.has( ".dockerignore" ) && ( await pathExists( context + "/.dockerignore" ) ) ) {
                files.push( ".dockerignore" );
            }

            // add dockerfile
            if ( options.dockerFile ) {
                if ( !index.has( options.dockerFile ) && !( await pathExists( context + "/" + options.dockerFile ) ) ) {
                    files.push( options.dockerFile );
                }
            }
            else if ( !index.has( "dockerfile" ) && !index.has( "Dockerfile" ) ) {
                if ( await pathExists( context + "/dockerfile" ) ) {
                    files.push( "dockerfile" );
                }
                else if ( await pathExists( context + "/Dockerfile" ) ) {
                    files.push( "Dockerfile" );
                }
            }

            const body = await createTar( context, {
                "patterns": files,
            } );

            return this._doRequest( "POST", "build", {
                "stream": true,
                signal,
                "params": {
                    "dockerfile": options.dockerFile,
                    "t": options.tag,
                    "extrahosts": options.extraHosts,
                    "q": options.quiet,
                    "nocache": !options.cache,
                    "cachefrom": options.cacheFrom,
                    "pull": options.pull,
                    "rm": options.rm,
                    "forcerm": options.forceRm,
                    "buildargs": options.args,
                    "labels": options.labels,
                    "secrets": options.secrets,

                    "shmsize": options.shmSize,
                    "memory": options.memory,
                    "memswap": options.memSwap,
                    "cpushares": options.cpuShares,
                    "cpusetcpus": options.cpuSetCpus,
                    "cpuperiod": options.cpuPeriod,
                    "cpuquota": options.cpuQuota,

                    "squash": options.squash,
                    "networkmode": options.networkMode,
                    "platform": options.platform,
                    "target": options.target,
                    "outputs": options.outputs,
                    "version": 2, // build using BuildKit
                },
                body,
                "registryConfig": credentials,
            } );
        }
    };
