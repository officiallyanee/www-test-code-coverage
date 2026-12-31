/**
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/

/*
* Builds `panel.js` from `panel.jsx` and the side menu of the coverage application, and updates the line coverage percentages in `packages.json` from the reports.
*
* Usage: node panel-prototype/build.js <path/to/www-test-code-coverage>
*/

'use strict';

// MODULES //

var path = require( 'path' );
var fs = require( 'fs' );


// VARIABLES //

// Path of the repository containing the coverage application:
var app = path.resolve( process.argv[ 2 ] || path.join( __dirname, '../../www-test-code-coverage-panel' ) );

// Use the application's copy of esbuild:
var esbuild = require( path.join( app, 'node_modules/esbuild' ) ); // eslint-disable-line stdlib/no-dynamic-require

// Path of the package list:
var LIST = path.join( __dirname, 'packages.json' );

// Regular expression for matching the line coverage percentage displayed at the top of a report:
var RE_LINES = /<span class="strong">([\d.]+)% <\/span>\s*<span class="quiet">Lines<\/span>/;


// FUNCTIONS //

/**
* Reads the line coverage percentage displayed in a package report.
*
* @private
* @param {Array} item - list item whose first element is a package name
* @returns {Array} package name and, if available, line coverage percentage
*/
function readCoverage( item ) {
	var match;
	var file;

	file = path.join( __dirname, '..', item[ 0 ], 'index.html' );
	if ( fs.existsSync( file ) ) {
		match = fs.readFileSync( file, 'utf8' ).match( RE_LINES );
	}
	return ( match ) ? [ item[ 0 ], parseFloat( match[ 1 ] ) ] : [ item[ 0 ] ];
}


// MAIN //

fs.writeFileSync( LIST, JSON.stringify( JSON.parse( fs.readFileSync( LIST, 'utf8' ) ).map( readCoverage ) ) );

esbuild.buildSync({
	'entryPoints': [ path.join( __dirname, 'panel.jsx' ) ],
	'outfile': path.join( __dirname, 'panel.js' ),
	'bundle': true,
	'minify': true,
	'target': 'es2015',
	'jsx': 'automatic',
	'jsxImportSource': 'preact',
	'loader': {
		'.css': 'text'
	},
	'nodePaths': [
		path.join( app, 'src/node_modules' ),
		path.join( app, 'node_modules' )
	],
	'alias': {
		'react': 'preact/compat',
		'react-dom': 'preact/compat',
		'app': path.join( app, 'src' ),
		'app-css': path.join( app, 'public/css/main' )
	}
});
