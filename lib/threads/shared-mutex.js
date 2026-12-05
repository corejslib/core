import ObjectsRegistry from "#lib/objects-registry";
import Counter from "#lib/threads/counter";

class SharedMutexesSet extends ObjectsRegistry {
    #api;
    #namespace;

    constructor ( api, { namespace } = {} ) {
        super();

        this.#api = api;
        this.#namespace = namespace;
    }

    // properties
    get namespace () {
        return this.#namespace;
    }

    // protected
    _createTarget ( id, destroy, options ) {
        return new SharedMutex( this.#api, id, {
            "namespace": this.#namespace,
            destroy,
        } );
    }

    _isTargetDestroyable ( target ) {
        return target.isDestroyable;
    }
}

export default class SharedMutex {
    #api;
    #id;
    #namespace;
    #destroy;
    #clusterMutexId;
    #waitingLocks = 0;
    #lockId;
    #disconnectListener;
    #abortController = new AbortController();
    #operationsCounter = new Counter();

    constructor ( api, id, { namespace, destroy } = {} ) {
        this.#api = api;
        this.#id = id;
        this.#namespace = namespace;
        this.#destroy = destroy;

        this.#clusterMutexId = namespace
            ? `${ namespace }/${ id }`
            : id;
    }

    // static
    static get Set () {
        return SharedMutexesSet;
    }

    // properties
    get id () {
        return this.#id;
    }

    get namespace () {
        return this.#namespace;
    }

    get waitingLocks () {
        return this.#waitingLocks;
    }

    get abortSignal () {
        return this.#abortController.signal;
    }

    get isDestroyable () {
        return !this.#operationsCounter.value;
    }

    // public
    async isLocked ( { signal } = {} ) {
        if ( this.#lockId ) return true;

        this.#startOperation();

        let res;

        while ( true ) {
            if ( signal?.aborted ) break;

            res = await this.#api.call( "mutexes/is-locked", this.#clusterMutexId );

            if ( res.ok ) break;

            await this.#api.waitConnect( { signal } );
        }

        return this.#finishOperation( res?.data );
    }

    async tryLock ( { signal } = {} ) {
        this.#startOperation();

        let res;

        while ( true ) {
            if ( signal?.aborted ) break;

            res = await this.#api.call( "mutexes/try-lock", this.#clusterMutexId );

            if ( res.ok ) break;

            await this.#api.waitConnect( { signal } );
        }

        // locked
        if ( res?.data ) {
            this.#onLock( res.data );

            return this.#finishOperation( true );
        }

        // not locked
        else {
            return this.#finishOperation( false );
        }
    }

    async lock ( { signal } = {} ) {
        this.#startOperation();

        this.#waitingLocks++;

        let res;

        while ( true ) {
            if ( signal?.aborted ) break;

            res = await this.#api.call( {
                "method": "mutexes/lock",
                "args": [ this.#clusterMutexId ],
                signal,
            } );

            if ( res.ok ) break;

            await this.#api.waitConnect( { signal } );
        }

        const locked = Boolean( res?.data );

        // locked
        if ( locked ) this.#onLock( res.data );

        this.#waitingLocks--;

        return this.#finishOperation( locked );
    }

    async unlock () {

        // not locked
        if ( !this.#lockId ) return true;

        const lockId = this.#lockId;

        this.#startOperation();

        const res = await this.#api.call( "mutexes/unlock", this.#clusterMutexId, lockId );

        if ( res.ok ) {

            // unlocked
            if ( res.data ) this.#onUnlock( lockId );

            return this.#finishOperation( res.data );
        }

        // connection error, unlocked automatically
        else {
            return this.#finishOperation( true );
        }
    }

    async wait ( { signal } = {} ) {
        let lockId = this.#lockId;

        while ( true ) {
            await this.#api.waitConnect( { signal } );
            if ( signal?.aborted ) break;

            // get current lock id
            if ( !lockId ) {
                const res = await this.#api.call( "mutexes/is-locked", this.#clusterMutexId );
                if ( !res.ok ) continue;

                // locked
                if ( res.data ) {
                    lockId = res.data;
                }

                // not locked
                else {
                    break;
                }
            }

            const res = await this.#api.call( {
                "method": "mutexes/wait",
                "args": [ this.#clusterMutexId, lockId ],
                signal,
            } );
            if ( res.ok ) break;
        }
    }

    [ Symbol.dispose ] () {
        this.unlock();
    }

    async [ Symbol.asyncDispose ] () {
        await this.unlock();
    }

    // private
    #onLock ( lockId ) {

        // previous lock was already released on the server, but the unlock response has not been processed yet
        if ( this.#lockId ) this.#onUnlock();

        this.#startOperation();

        this.#lockId = lockId;

        // subscribe
        this.#disconnectListener = () => this.#onUnlock();
        this.#api.once( "disconnect", this.#disconnectListener );
    }

    #onUnlock ( lockId ) {
        if ( !this.#lockId ) return;

        // stale unlock of a lock that has already been replaced by a newer one
        if ( lockId && lockId !== this.#lockId ) return;

        this.#lockId = null;

        const abortController = this.#abortController;

        this.#abortController = new AbortController();
        abortController.abort();

        // unsubscribe
        if ( this.#disconnectListener ) {
            this.#api.off( "disconnect", this.#disconnectListener );

            this.#disconnectListener = null;
        }

        this.#finishOperation();
    }

    #startOperation () {
        this.#operationsCounter.value++;
    }

    #finishOperation ( res ) {
        this.#operationsCounter.value--;

        if ( this.isDestroyable ) this.#destroy?.();

        return res;
    }
}
