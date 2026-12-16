import Events from "#lib/events";
import Counter from "#lib/threads/counter";
import { isPlainObject, sleep } from "#lib/utils";

const SERVICE_DISCOVERY_HOSTNAME = "service-discovery",
    RETRY_DELAY = 1000;

export default class ServiceDiscovery {
    #api;
    #appName;
    #events = new Events();
    #updateCounter = new Counter();
    #localServices = {};
    #localVersion = 0;
    #synchedLocalVersion = 0;
    #localUpdateStarted = false;
    #remoteVersion = -1;
    #remoteUpdateStarted = false;
    #remoteServices = new Map();
    #remoteMetadata = new Map();

    constructor ( api, { appName } = {} ) {
        this.#api = api;
        this.#appName = appName;

        this.#api.on( "connect", this.#onConnect.bind( this ) );
        this.#api.on( "disconnect", this.#onDisconnect.bind( this ) );
        this.#api.on( "service-discovery/update", this.#mergeUpdate.bind( this ) );

        this.#onConnect();
    }

    // static
    static get hostname () {
        return SERVICE_DISCOVERY_HOSTNAME;
    }

    // properties
    get appName () {
        return this.#appName;
    }

    get isUpdated () {
        return !this.#localUpdateStarted && !this.#remoteUpdateStarted;
    }

    // public
    addService ( serviceName, port, { hostname, pathname = "/", metadata } = {} ) {
        if ( !this.#localServices[ serviceName ] ) {
            this.#localServices[ serviceName ] = {
                hostname,
                port,
                pathname,
                "metadata": {},
            };

            if ( metadata ) {
                try {
                    for ( const [ name, data ] of Object.entries( metadata ) ) {
                        this.#setServiceMetadata( serviceName, name, data );
                    }
                }
                catch ( e ) {

                    // do not leave partially added service
                    delete this.#localServices[ serviceName ];

                    throw e;
                }
            }

            this.#localVersion++;

            this.#updateLocal();
        }

        return this;
    }

    deleteService ( serviceName ) {
        if ( this.#localServices[ serviceName ] ) {
            delete this.#localServices[ serviceName ];

            this.#localVersion++;

            this.#updateLocal();
        }

        return this;
    }

    async getServices ( { appName, serviceName, signal } = {} ) {
        const updated = await this.waitUpdate( { signal } );
        if ( !updated ) return;

        const services = [];

        for ( const service of this.#remoteServices.values() ) {
            if ( appName && service.appName !== appName ) continue;
            if ( serviceName && service.serviceName !== serviceName ) continue;

            services.push( {
                "uri": service.uri,
                "hostname": service.hostname,
            } );
        }

        return services;
    }

    setServiceMetadata ( serviceName, metadataName, metadata ) {
        const updated = this.#setServiceMetadata( serviceName, metadataName, metadata );

        if ( updated ) {
            this.#localVersion++;

            this.#updateLocal();
        }

        return this;
    }

    deleteServiceMetadata ( serviceName, metadataName ) {
        return this.setServiceMetadata( serviceName, metadataName );
    }

    async getMetadata ( { metadataName, appName, serviceName, signal } = {} ) {
        const updated = await this.waitUpdate( { signal } );
        if ( !updated ) return;

        const metadata = {};

        for ( const [ name, entries ] of this.#remoteMetadata.entries() ) {
            if ( metadataName && metadataName !== name ) continue;

            for ( const [ id, entry ] of Object.entries( entries ) ) {
                if ( appName && appName !== entry.appName ) continue;
                if ( serviceName && serviceName !== entry.serviceName ) continue;

                metadata[ name ] ??= {};
                metadata[ name ][ id ] = {
                    "metadataName": entry.metadataName,
                    "appName": entry.appName,
                    "serviceName": entry.serviceName,
                    "data": entry.data,
                };
            }
        }

        return metadata;
    }

    async waitUpdate ( { signal } = {} ) {
        await this.#updateCounter.wait( { signal } );

        return this.isUpdated;
    }

    on ( event, callback ) {
        this.#events.on( event, callback );

        return this;
    }

    once ( event, callback ) {
        this.#events.once( event, callback );

        return this;
    }

    off ( event, callback ) {
        this.#events.off( event, callback );

        return this;
    }

    // private
    #setServiceMetadata ( serviceName, metadataName, metadata ) {
        if ( !this.#localServices[ serviceName ] ) {
            return false;
        }

        if ( metadata ) {
            if ( !isPlainObject( metadata ) ) throw new TypeError( "Metadata is not valid" );
            metadata = JSON.stringify( metadata );
        }
        else {
            metadata = undefined;
        }

        const currentMetadata = this.#localServices[ serviceName ].metadata[ metadataName ]?.data ?? undefined,
            version = Math.max( Date.now(), ( this.#localServices[ serviceName ].metadata[ metadataName ]?.version ?? 0 ) + 1 );

        if ( currentMetadata ) {
            if ( metadata ) {
                if ( currentMetadata === metadata ) {
                    return false;
                }
                else {
                    this.#localServices[ serviceName ].metadata[ metadataName ].version = version;
                    this.#localServices[ serviceName ].metadata[ metadataName ].data = metadata;

                    return true;
                }
            }
            else {
                this.#localServices[ serviceName ].metadata[ metadataName ].version = version;
                this.#localServices[ serviceName ].metadata[ metadataName ].data = undefined;

                return true;
            }
        }
        else {
            if ( metadata ) {
                this.#localServices[ serviceName ].metadata[ metadataName ] = {
                    "version": version,
                    "data": metadata,
                };

                return true;
            }
            else {
                return false;
            }
        }
    }

    #onConnect () {
        this.#updateLocal();
        this.#updateRemote();
    }

    #onDisconnect () {
        this.#synchedLocalVersion = 0;
        this.#remoteVersion = -1;
    }

    async #updateLocal () {
        if ( this.#localUpdateStarted ) return;
        this.#localUpdateStarted = true;

        this.#updateCounter.value++;

        while ( true ) {
            if ( !this.#api?.isConnected ) break;

            if ( this.#localVersion === this.#synchedLocalVersion ) break;

            if ( !this.#appName ) break;

            const version = this.#localVersion;

            const res = await this.#api.call( "service-discovery/set-host-services", {
                version,
                "appName": this.#appName,
                "services": this.#localServices,
            } );

            if ( res.ok ) {
                this.#synchedLocalVersion = version;
            }
            else {
                await sleep( RETRY_DELAY );
            }
        }

        this.#localUpdateStarted = false;

        this.#updateCounter.value--;
    }

    async #updateRemote () {
        if ( this.#remoteUpdateStarted ) return;
        this.#remoteUpdateStarted = true;

        this.#updateCounter.value++;

        while ( true ) {
            if ( !this.#api?.isConnected ) break;

            const res = await this.#api.call( "service-discovery/get-update" );

            if ( res.ok ) {
                this.#mergeUpdate( res.data );

                break;
            }
            else {
                await sleep( RETRY_DELAY );
            }
        }

        this.#remoteUpdateStarted = false;

        this.#updateCounter.value--;
    }

    #mergeUpdate ( data ) {
        if ( data.version <= this.#remoteVersion ) return;
        this.#remoteVersion = data.version;

        this.#mergeRemoteServices( data.services );

        this.#mergeRemoteMetadata( data.metadata );
    }

    #mergeRemoteServices ( services ) {
        const index = {},
            added = [],
            deleted = [];

        for ( const group of Object.values( services ) ) {
            for ( const service of group ) {
                index[ `${ service.appName }/${ service.serviceName }/${ encodeURIComponent( service.uri ) }` ] = service;
            }
        }

        for ( const [ id, service ] of Object.entries( index ) ) {

            // service added
            if ( !this.#remoteServices.has( id ) ) {
                added.push( service );

                this.#remoteServices.set( id, service );
            }
        }

        for ( const [ id, service ] of this.#remoteServices.entries() ) {

            // service deleted
            if ( !index[ id ] ) {
                deleted.push( service );

                this.#remoteServices.delete( id );
            }
        }

        for ( const service of added ) {
            this.#events.emit( `add/${ service.appName }/${ service.serviceName }`, {
                "uri": service.uri,
                "hostname": service.hostname,
            } );
        }

        for ( const service of deleted ) {
            this.#events.emit( `delete/${ service.appName }/${ service.serviceName }`, {
                "uri": service.uri,
                "hostname": service.hostname,
            } );
        }
    }

    #mergeRemoteMetadata ( metadata ) {
        const events = [];

        // metadata added or updated
        for ( const [ name, items ] of Object.entries( metadata ) ) {
            for ( const [ id, item ] of Object.entries( items ) ) {
                const current = this.#remoteMetadata.get( name )?.[ id ];

                if ( current && current.dataJson === item.data ) continue;

                const entry = {
                    "metadataName": name,
                    "appName": item.appName,
                    "serviceName": item.serviceName,
                    "dataJson": item.data,
                    "data": JSON.parse( item.data ),
                };

                if ( !this.#remoteMetadata.has( name ) ) {
                    this.#remoteMetadata.set( name, {} );
                }

                this.#remoteMetadata.get( name )[ id ] = entry;

                events.push( [ current
                    ? "update"
                    : "add", name, entry ] );
            }
        }

        // metadata deleted
        for ( const [ name, entries ] of this.#remoteMetadata.entries() ) {
            for ( const id in entries ) {
                if ( metadata[ name ]?.[ id ] ) continue;

                events.push( [ "delete", name, entries[ id ] ] );

                delete entries[ id ];
            }

            // remove empty section
            if ( !Object.keys( entries ).length ) {
                this.#remoteMetadata.delete( name );
            }
        }

        for ( const [ type, name, entry ] of events ) {
            this.#events.emit( `${ type }-metadata/${ name }`, {
                "metadataName": entry.metadataName,
                "appName": entry.appName,
                "serviceName": entry.serviceName,
                "data": entry.data,
            } );
        }
    }
}
