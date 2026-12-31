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
* Builds the demo with all packages by adding the side menu to a copy of every coverage report.
*
* Usage: node panel-prototype/build_site.js <path/to/reports> <path/to/output>
*
* ## Notes
*
* -   The first argument must be the root directory of a Git checkout containing unmodified reports. Only files tracked by that checkout are read, such that other branches checked out in sub-directories are ignored.
* -   The reports are not modified. Existing files in the output directory are overwritten, and thus the script can be safely run again.
*/

'use strict';

// MODULES //

var execFileSync = require( 'child_process' ).execFileSync;
var path = require( 'path' );
var fs = require( 'fs' );


// VARIABLES //

// Root directory of the demo:
var DEMO = path.resolve( __dirname, '..' );

// Files which every report needs and of which a single copy in the root directory is sufficient:
var SHARED = [ 'base.css', 'prettify.css', 'prettify.js', 'sorter.js', 'block-navigation.js', 'favicon.png', 'sort-arrow-sprite.png' ];

// Top-level directories which do not contain coverage reports:
var RE_IGNORE = /^(etc|lib|node_modules|public|server|src|tmp|tools)\//;

// Directories inside of a package:
var RE_INTERNAL = /\/(benchmark|bin|data|docs|etc|examples|include|lib|scripts|src|test)(\/|$)/;

// Regular expressions for matching links to shared files:
var RE_LINKS = /((?:href|src)=")(?:\.\.\/)*(base\.css|prettify\.css|prettify\.js|sorter\.js|block-navigation\.js|favicon\.png)"/g;
var RE_SPRITE = /url\((?:\.\.\/)*sort-arrow/g;

// Regular expression for matching the line coverage percentage displayed at the top of a report:
var RE_LINES = /<span class="strong">([\d.]+)% <\/span>\s*<span class="quiet">Lines<\/span>/;

// Markup which reserves space for the side menu and displays its background before the side menu loads (note: colors and sizes match `side_menu.css`):
var RESERVE = '<style>html:not(.has-side-menu) body{padding-left:48px}@media(min-width:1080px){html:not(.has-side-menu):not(.side-menu-closed) body{padding-left:350px}html:not(.side-menu-ready):not(.side-menu-closed) body::before{content:"";position:fixed;top:0;bottom:0;left:0;width:350px;background:linear-gradient(#1f1f1f,#1f1f1f) 0 76px/100% 40px no-repeat,linear-gradient(#242627,#242627) 0 116px no-repeat,linear-gradient(145deg,#1D1F20,#404348)}}</style><script>try{if(JSON.parse(sessionStorage.getItem(\'coverage-side-menu-state\')).open===false){document.documentElement.classList.add(\'side-menu-closed\')}}catch(e){}</script>';


// FUNCTIONS //

/**
* Returns a list of report pages.
*
* @private
* @param {string} dir - root directory of a Git checkout
* @returns {StringArray} paths relative to the root directory
*/
function listPages( dir ) {
	var out = execFileSync( 'git', [ 'ls-files', '-z' ], {
		'cwd': dir,
		'encoding': 'utf8',
		'maxBuffer': 256 * 1024 * 1024
	});
	return out.split( '\0' ).filter( isPage );
}

/**
* Tests whether a file is a report page.
*
* @private
* @param {string} file - path relative to the root directory
* @returns {boolean} boolean indicating whether a file is a report page
*/
function isPage( file ) {
	return /\/[^/]+\.html$/.test( file ) && !RE_IGNORE.test( file );
}

/**
* Adds the side menu to a report page.
*
* @private
* @param {string} html - report page
* @param {string} file - path relative to the root directory
* @throws {Error} unexpected markup
* @returns {string} updated page
*/
function addPanel( html, file ) {
	var parts;
	var foot;
	var up;
	var i;

	parts = html.split( '</head>' );
	if ( parts.length !== 2 ) {
		throw new Error( 'unexpected error. Unable to add the side menu, as a page does not have exactly one `</head>`. Page: `'+file+'`.' );
	}
	// Source code is escaped, and thus only the scripts at the end of a page can match:
	i = parts[ 1 ].search( /<script src="(?:\.\.\/)*prettify\.js">/ );
	if ( i < 0 ) {
		throw new Error( 'unexpected error. Unable to add the side menu, as a page does not load `prettify.js`. Page: `'+file+'`.' );
	}
	up = file.replace( /[^/]+/g, '..' ).slice( 0, -2 );
	foot = parts[ 1 ].slice( i ).replace( RE_LINKS, '$1'+up+'$2"' );
	return parts[ 0 ].replace( RE_LINKS, '$1'+up+'$2"' ).replace( RE_SPRITE, 'url('+up+'sort-arrow' ) +
		'<meta name="robots" content="noindex">' + RESERVE + '<script src="'+up+'panel-prototype/panel.js" defer onerror="document.documentElement.classList.add(\'side-menu-closed\')"></script>\n</head>' +
		parts[ 1 ].slice( 0, i ) + foot;
}

/**
* Copies the files used by every page to another directory.
*
* @private
* @param {string} out - output directory
*/
function copyShared( out ) {
	var files = SHARED.concat( 'index.html', 'panel-prototype/panel.js', 'panel-prototype/fonts' );
	var i;
	for ( i = 0; i < files.length; i++ ) {
		fs.cpSync( path.join( DEMO, files[ i ] ), path.join( out, files[ i ] ), {
			'recursive': true
		});
	}
}


// MAIN //

/**
* Main execution sequence.
*
* @private
* @throws {Error} must provide two directories
* @throws {Error} unable to find any reports
*/
function main() {
	var match;
	var pages;
	var html;
	var list;
	var file;
	var pkg;
	var src;
	var out;
	var i;

	if ( process.argv.length !== 4 ) {
		throw new Error( 'invalid invocation. Usage: node build_site.js <path/to/reports> <path/to/output>' );
	}
	src = path.resolve( process.argv[ 2 ] );
	out = path.resolve( process.argv[ 3 ] );
	if ( src === out ) {
		throw new Error( 'invalid invocation. The output directory must differ from the directory containing reports.' );
	}
	pages = listPages( src );
	if ( pages.length === 0 ) {
		throw new Error( 'unexpected error. Unable to find any reports. Directory: `'+src+'`.' );
	}
	list = [];
	for ( i = 0; i < pages.length; i++ ) {
		// Note: Latin-1 maps every byte to a single character, and thus all other bytes are written unchanged...
		html = fs.readFileSync( path.join( src, pages[ i ] ), 'latin1' );
		file = path.join( out, pages[ i ] );
		fs.mkdirSync( path.dirname( file ), {
			'recursive': true
		});
		fs.writeFileSync( file, addPanel( html, pages[ i ] ), 'latin1' );

		pkg = path.posix.dirname( pages[ i ] );
		if ( path.posix.basename( pages[ i ] ) === 'index.html' && !RE_INTERNAL.test( pkg ) ) {
			match = html.match( RE_LINES );
			list.push( ( match ) ? [ pkg, parseFloat( match[ 1 ] ) ] : [ pkg ] );
		}
	}
	if ( out !== DEMO ) {
		copyShared( out );
	}
	list.sort( compare );
	fs.writeFileSync( path.join( out, 'panel-prototype', 'packages.json' ), JSON.stringify( list ) );
	console.log( 'Added the side menu to %d pages of %d packages.', pages.length, list.length );
}

/**
* Comparison function for sorting packages by name.
*
* @private
* @param {Array} a - first list item
* @param {Array} b - second list item
* @returns {number} number indicating the order
*/
function compare( a, b ) {
	return ( a[ 0 ] < b[ 0 ] ) ? -1 : 1;
}

main();
