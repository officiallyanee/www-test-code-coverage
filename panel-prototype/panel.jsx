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

'use strict';

// MODULES //

import React, { Fragment, cloneElement } from 'react';
import { render } from 'preact';
import PACKAGE_DATA_CACHE from 'pkg-data-cache';
import packageData from 'package-data';
import hasReport from 'has-report';
import deprefix from 'deprefix-pkg-name';
import OpenButton from 'app/components/side-menu/open_button.jsx';
import SideMenuDrawer from 'app/components/side-menu/drawer.jsx';
import SIDE_MENU_CSS from 'app-css/side_menu.css';
import PANEL_CSS from './panel.css';


// VARIABLES //

// Coverage reports are only available for the latest version:
var VERSION = 'latest';

// Media query for determining whether to initially open the side menu:
var WIDE = '(min-width: 1080px)';

// Site root (e.g., `/www-test-code-coverage/panel-demo/`):
var MOUNT = new URL( '..', document.currentScript.src ).pathname;

// Keys for caching data between pages:
var LIST_KEY = 'coverage-side-menu-package-coverage';
var STATE_KEY = 'coverage-side-menu-state';

// Regular expression for matching digits after the first decimal place:
var RE_EXTRA_DIGITS = /(\.\d)\d+$/;

// Hash mapping package names to line coverage percentages:
var COVERAGE = {};


// FUNCTIONS //

/**
* Reads a cached value.
*
* @private
* @param {string} key - key
* @returns {(Object|Array|null)} cached value
*/
function read( key ) {
	try {
		return JSON.parse( window.sessionStorage.getItem( key ) );
	} catch ( err ) {
		return null;
	}
}

/**
* Caches a value.
*
* @private
* @param {string} key - key
* @param {(Object|Array)} value - value
*/
function write( key, value ) {
	try {
		window.sessionStorage.setItem( key, JSON.stringify( value ) );
	} catch ( err ) {
		// Storage may be full or unavailable, in which case the side menu still works, but does not remember its state...
	}
}

/**
* Returns the path of the current page relative to the site root.
*
* @private
* @returns {string} path
*/
function currentPath() {
	return window.location.pathname.slice( MOUNT.length ).replace( /(^|\/)index\.html$/, '$1' );
}

/**
* Resolves the package to which a report belongs.
*
* @private
* @param {string} path - report path (e.g., `math/base/special/abs/main.js.html`)
* @returns {string} package name (e.g., `math/base/special/abs`)
*/
function report2pkg( path ) {
	var parts = path.split( '/' );
	var pkg;
	do {
		parts.pop();
		pkg = parts.join( '/' );
	} while ( parts.length > 0 && !hasReport( pkg, VERSION ) );
	return pkg;
}

/**
* Adds a stylesheet to the current page.
*
* @private
* @param {string} css - stylesheet
*/
function addStyles( css ) {
	var el = document.createElement( 'style' );
	el.textContent = css;
	document.head.appendChild( el );
}

/**
* Invokes a callback once the page body is available.
*
* @private
* @param {Callback} clbk - callback to invoke
* @returns {void}
*/
function onBody( clbk ) {
	var observer;
	if ( document.body ) {
		return clbk();
	}
	observer = new MutationObserver( onChange );
	observer.observe( document.documentElement, {
		'childList': true
	});

	/**
	* Callback invoked upon a change to the page.
	*
	* @private
	*/
	function onChange() {
		if ( document.body ) {
			observer.disconnect();
			clbk();
		}
	}
}

/**
* Adds a line coverage percentage to a package link.
*
* ## Notes
*
* -   Percentages are truncated, rather than rounded, so that only fully covered packages display `100%`.
* -   If a package does not have a known percentage, the function returns the link unchanged.
*
* @private
* @param {ReactElement} link - package link
* @param {string} pkg - package name
* @returns {ReactElement} package link
*/
function addCoverage( link, pkg ) {
	var content;
	var pct;

	pct = COVERAGE[ pkg ];
	if ( pct === void 0 ) {
		return link;
	}
	content = (
		<Fragment>
			<span className="side-menu-list-item-name">{ link.props.children }</span>
			{ ' ' }
			<span className="side-menu-list-item-coverage">
				{ String( pct ).replace( RE_EXTRA_DIGITS, '$1' )+'%' }
				<span className="side-menu-visually-hidden"> line coverage</span>
			</span>
		</Fragment>
	);
	return cloneElement( link, {
		'className': 'side-menu-list-item-link'
	}, content );
}

/**
* Loads the list of packages.
*
* @private
* @param {Callback} clbk - callback to invoke upon loading the list
* @returns {void}
*/
function loadPackages( clbk ) {
	var list = read( LIST_KEY );
	if ( list ) {
		return clbk( null, list );
	}
	fetch( MOUNT+'panel-prototype/packages.json' )
		.then( onResponse )
		.then( onData )
		.catch( clbk );

	/**
	* Callback invoked upon receiving an HTTP response.
	*
	* @private
	* @param {Object} response - response object
	* @throws {Error} unexpected status code
	* @returns {Promise} promise which resolves to a list of packages
	*/
	function onResponse( response ) {
		if ( !response.ok ) {
			throw new Error( 'unexpected error. Unable to load packages.' );
		}
		return response.json();
	}

	/**
	* Callback invoked upon receiving a list of packages.
	*
	* @private
	* @param {Array<Array>} list - list of packages and their line coverage percentages
	*/
	function onData( list ) {
		write( LIST_KEY, list );
		clbk( null, list );
	}
}


// MAIN //

/**
* Side menu drawer which remembers its state between pages.
*
* @private
*/
class Drawer extends SideMenuDrawer {
	/**
	* Returns a side menu drawer which remembers its state between pages.
	*
	* @private
	* @constructor
	* @param {Object} props - component properties (see `SideMenuDrawer`)
	* @param {Object} props.saved - saved state
	* @returns {ReactComponent} component
	*/
	constructor( props ) {
		var saved;
		var i;

		super( props );

		saved = props.saved;
		if ( saved.expanded ) {
			// Note: ancestors of the current package have already been expanded and should remain so...
			for ( i = 0; i < saved.expanded.length; i++ ) {
				this.state.expanded[ saved.expanded[ i ] ] = true;
			}
		}
		if ( saved.filter ) {
			this._cachedState = this._snapshot();
			this.state.filter = saved.filter;
		}
	}

	/**
	* Saves the current state.
	*
	* @private
	*/
	_save = () => {
		var expanded = this.state.expanded;
		var list = document.getElementById( 'side-menu-list' );
		if ( this.state.filter && this._cachedState ) {
			expanded = this._cachedState.expanded;
		}
		write( STATE_KEY, {
			// On small screens, the side menu is always initially closed, so only remember the choice made on larger screens:
			'open': ( window.matchMedia( WIDE ).matches ) ? this.props.open : this.props.saved.open,
			'filter': this.state.filter,
			'expanded': Object.keys( expanded ).filter( isExpanded ),
			'scroll': ( list ) ? list.scrollTop : 0
		});

		/**
		* Tests whether a namespace is expanded.
		*
		* @private
		* @param {string} pkg - package name
		* @returns {boolean} result
		*/
		function isExpanded( pkg ) {
			return expanded[ pkg ];
		}
	}

	/**
	* Restores the scroll position, while ensuring that the active package is visible.
	*
	* @private
	*/
	_restoreScroll = () => {
		var list = document.getElementById( 'side-menu-list' );
		var el;
		if ( list && this.props.saved.scroll ) {
			list.scrollTop = this.props.saved.scroll;
			el = list.querySelector( '.active-package' );
			if ( el ) {
				el.scrollIntoView({
					'block': 'nearest'
				});
			}
		}
	}

	/**
	* Renders a namespace tree node.
	*
	* @private
	* @param {Object} node - namespace tree node
	* @param {Object} hash - hash indicating whether a namespace tree node is expanded
	* @param {NonNegativeInteger} level - namespace level
	* @returns {ReactElement} React element
	*/
	_renderNamespace( node, hash, level ) {
		var submenu;
		var item;
		var el;

		el = super._renderNamespace( node, hash, level );
		item = el.props.children[ 0 ];
		submenu = el.props.children[ 1 ];
		item = cloneElement( item, null, addCoverage( item.props.children[ 0 ], deprefix( node.name ) ), item.props.children[ 1 ] );
		return cloneElement( el, null, item, submenu );
	}

	/**
	* Renders an individual package tree node.
	*
	* @private
	* @param {Object} node - tree node
	* @param {NonNegativeInteger} level - package level
	* @returns {ReactElement} React element
	*/
	_renderPackage( node, level ) {
		var el = super._renderPackage( node, level );
		return cloneElement( el, null, addCoverage( el.props.children, deprefix( node.name ) ) );
	}

	/**
	* Callback invoked immediately after mounting a component (i.e., is inserted into the tree).
	*
	* @private
	*/
	componentDidMount() {
		super.componentDidMount();
		window.addEventListener( 'pagehide', this._save );
		if ( this.state.filter ) {
			this._filterMenu();
			this.setState( {}, this._restoreScroll );
		} else {
			this._restoreScroll();
		}
	}

	/**
	* Callback invoked immediately before unmounting a component.
	*
	* @private
	*/
	componentWillUnmount() {
		window.removeEventListener( 'pagehide', this._save );
	}
}

/**
* Package side menu for a static coverage report page.
*
* @private
*/
class Panel extends React.Component {
	/**
	* Returns a package side menu component.
	*
	* @private
	* @constructor
	* @param {Object} props - component properties
	* @param {Object} props.saved - saved state
	* @returns {ReactComponent} component
	*/
	constructor( props ) {
		super( props );
		this.state = {
			// Boolean indicating whether the side menu is open:
			'open': isOpen( props.saved )
		};
	}

	/**
	* Callback invoked upon opening the side menu.
	*
	* @private
	*/
	_onOpen = () => {
		this._onToggle( true );
	}

	/**
	* Callback invoked upon toggling the side menu.
	*
	* @private
	* @param {boolean} bool - boolean indicating whether the side menu should be open
	*/
	_onToggle = ( bool ) => {
		setLayout( bool );
		this.setState({
			'open': bool
		});
	}

	/**
	* Callback invoked upon a "click" event.
	*
	* @private
	* @param {Object} event - event object
	*/
	_onClick = ( event ) => {
		var link = event.target.closest( 'a[href]' );

		// Avoid reloading the current page:
		if ( link && link.pathname === window.location.pathname && !event.metaKey && !event.ctrlKey && !event.shiftKey ) {
			event.preventDefault();
		}
	}

	/**
	* Callback invoked immediately after updating a component.
	*
	* @private
	* @param {Object} prevProps - previous properties
	* @param {Object} prevState - previous state
	*/
	componentDidUpdate( prevProps, prevState ) {
		// The button which was used to toggle the menu is now hidden, so move focus to its counterpart...
		if ( this.state.open !== prevState.open ) {
			document.querySelector( ( this.state.open ) ? '.side-menu-close-button' : '.side-menu-open-button' ).focus();
		}
	}

	/**
	* Renders the component.
	*
	* @private
	* @returns {ReactElement} React element
	*/
	render() {
		return (
			<Fragment>
				<OpenButton
					hide={ this.state.open }
					onClick={ this._onOpen }
				/>
				<div className="side-menu-wrapper" onClick={ this._onClick }>
					<Drawer
						open={ this.state.open }
						version={ VERSION }
						mount={ MOUNT }
						pkg={ report2pkg( currentPath() ) }
						saved={ this.props.saved }
						onToggle={ this._onToggle }
					/>
				</div>
			</Fragment>
		);
	}
}

/**
* Tests whether the side menu should initially be open.
*
* ## Notes
*
* -   On small screens, the side menu covers the report and is thus always initially closed.
*
* @private
* @param {Object} saved - saved state
* @returns {boolean} result
*/
function isOpen( saved ) {
	return window.matchMedia( WIDE ).matches && saved.open !== false;
}

/**
* Makes room for the side menu.
*
* @private
* @param {boolean} open - boolean indicating whether the side menu is open
*/
function setLayout( open ) {
	document.documentElement.classList.add( 'has-side-menu' );
	document.documentElement.classList.toggle( 'side-menu-open', open );
}

/**
* Adds a side menu to the current page.
*
* @private
*/
function main() {
	var saved = read( STATE_KEY ) || {};

	addStyles( PANEL_CSS+SIDE_MENU_CSS.replace( '../common/fonts/lato/latin/', MOUNT+'panel-prototype/fonts/' ) );

	// Make room before the report is displayed in order to avoid shifting its content:
	setLayout( isOpen( saved ) );
	loadPackages( onPackages );

	/**
	* Callback invoked upon loading a list of packages.
	*
	* @private
	* @param {(Error|null)} error - error object
	* @param {Array<Array>} list - list of packages and their line coverage percentages
	*/
	function onPackages( error, list ) {
		var names;
		var i;
		if ( !error ) {
			names = [];
			for ( i = 0; i < list.length; i++ ) {
				names.push( list[ i ][ 0 ] );
				COVERAGE[ list[ i ][ 0 ] ] = list[ i ][ 1 ];
			}
			PACKAGE_DATA_CACHE[ VERSION ] = packageData( names );
		}
		onBody( mount );

		/**
		* Inserts the side menu before the report.
		*
		* @private
		* @returns {void}
		*/
		function mount() {
			var el = document.createElement( 'div' );
			document.body.insertBefore( el, document.body.firstChild );

			// Remove the placeholder displayed while the side menu loads:
			document.documentElement.classList.add( 'side-menu-ready' );
			if ( error ) {
				el.innerHTML = '<div class="side-menu-drawer"><p class="side-menu-error" role="alert">Unable to load packages.</p></div>';
				return;
			}
			render( <Panel saved={ saved } />, el );
		}
	}
}

main();
