#!/usr/bin/env -S node

import { strictEqual } from "node:assert";
import { suite, test } from "node:test";
import Browser from "#lib/browser";
import fetch from "#lib/fetch";
import Cookie from "#lib/http/cookie";
import HttpServer from "#lib/http/server";

const TESTS = [
    {
        "name": "a",
        "value": "b",
        "path": "/",
    },
    {
        "name": "test1",
        "value": ` test- \u{4}-;",\\ мама`,
    },
    {
        "name": "test",
    },
    {
        "value": "test",
    },
    {
        "name": "test яяя ;,=",
        "value": "test value ййй ;,=",
        "path": "/aaa/ мама ; ,=/",
    },
];

suite( "http", () => {
    suite( "cookies", () => {
        suite( "browser", () => {
            for ( let n = 0; n < TESTS.length; n++ ) {
                test( n + "", async () => {
                    await testCookies( TESTS[ n ], true );
                } );
            }
        } );

        suite( "fetch", () => {
            for ( let n = 0; n < TESTS.length; n++ ) {
                test( n + "", async () => {
                    await testCookies( TESTS[ n ], false );
                } );
            }
        } );
    } );
} );

async function testCookies ( cookie, useBrowser ) {
    cookie = Cookie.new( cookie );

    const headers = await new Promise( resolve => getHeaders( cookie, useBrowser, resolve ) );

    strictEqual( headers.cookie.cookies?.[ cookie.name ]?.value, cookie.value );
}

async function getHeaders ( cookie, useBrowser, callback ) {
    var res, browser;

    const server = new HttpServer().get( "/*", async req => {
        if ( req.url.searchParams?.has( "done" ) ) {
            await req.end();

            await server.stop();

            browser?.close();

            callback( req.headers );
        }
        else {
            await req.end( {
                "status": 307,
                "headers": {
                    "location": {

                        // "location" encodes strings with encodeURI(), so "%" becomes "%25",
                        // an URL instance is used as is and keeps "%3B" in the path
                        "uri": new URL( req.url.pathname + "?done", req.url ),
                    },
                    "set-cookie": cookie,
                },
            } );
        }
    } );

    res = await server.start( {
        "hostname": "localhost",
        "port": 0,
    } );

    const url = new URL( `http://localhost:${ res.data.port }/` );

    // ";" can't be used in the "Path" attribute of the "Set-Cookie" header,
    // so it is sent as "%3B", the request url must contain the same "%3B" to match the cookie path
    if ( cookie.path ) url.pathname = cookie.path.replaceAll( ";", "%3B" );

    if ( useBrowser ) {
        browser = new Browser( url, {
            "incognito": true,
            "headless": true,
        } );
    }
    else {
        await fetch( url, {
            "cookies": true,
            "redirect": "follow",
            "dispatcher": new fetch.Dispatcher( {
                "pipelining": 0,
            } ),
        } );
    }
}
