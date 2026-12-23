/* Prototype package panel for coverage.stdlib.io. Shared by both options. Not production code. */
( function main() {
	'use strict';
	var script = document.currentScript;
	var ROOT = new URL( '..', script.src ).pathname; // site root
	var MODE = script.getAttribute( 'data-mode' ) || 'injected';
	var WIDTH = 300;
	var KEY = 'coverage-panel';
	var PKGS;
	var CHILDREN;
	var state = load();

	var CSS = [
		':host{all:initial;position:fixed;inset:0 auto 0 0;width:'+WIDTH+'px;z-index:10;font:14px/1.4 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#e6e6e6}',
		'*{box-sizing:border-box}',
		'nav{display:flex;flex-direction:column;height:100%;background:#242627;border-right:1px solid #111}',
		'.head{padding:14px 16px 10px;background:linear-gradient(145deg,#1D1F20,#404348);border-bottom:2px solid #1b1c1d}',
		'.title{font-weight:600;font-size:15px;color:#fff;text-decoration:none;display:block;margin-bottom:10px}',
		'label{display:block;font-size:12px;color:#c4c8cc;margin-bottom:4px}',
		'input[type=search]{width:100%;font:inherit;padding:6px 8px;border:1px solid #757575;border-radius:4px;background:#1f1f1f;color:#fff;color-scheme:dark}',
		'.count{font-size:12px;color:#c4c8cc;margin:6px 0 0;min-height:17px}',
		'.list{flex:1;overflow:auto;color-scheme:dark;padding:6px 0}',
		'ul{list-style:none;margin:0;padding:0}',
		'.row{display:flex;align-items:center;min-height:28px}',
		'.row:hover{background:#303336}',
		'.row.active{background:#3a4046;box-shadow:inset 3px 0 #6cb6ff}',
		'.row a,.row .txt{flex:1;min-width:0;padding:4px 6px 4px 0;color:#e6e6e6;text-decoration:none;overflow-wrap:anywhere}',
		'.row.active a{font-weight:600}',
		'.row .txt{color:#9aa0a6}',
		'button.t{flex:none;width:28px;height:28px;border:0;background:none;font:16px/1 monospace;color:#c4c8cc;cursor:pointer}',
		'.sp{flex:none;width:28px}',
		'.pct{flex:none;padding-right:12px;font-size:12px;font-variant-numeric:tabular-nums;color:#b4b9be}',
		'.pct.low{color:#ff9d94;font-weight:600}',
		'a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid #6cb6ff;outline-offset:-2px}',
		'.foot{padding:8px 16px;border-top:2px solid #1b1c1d;font-size:12px;color:#c4c8cc}',
		'.foot label{display:flex;gap:6px;align-items:center;margin:0;cursor:pointer}'
	].join( '\n' );

	// Create an element. `attrs` maps attribute names to values; `kids` is a list of elements and strings.
	function el( tag, attrs, kids ) {
		var e = document.createElement( tag );
		Object.keys( attrs || {} ).forEach( function set( k ) {
			e.setAttribute( k, attrs[ k ] );
		});
		e.append.apply( e, kids || [] );
		return e;
	}
	function percent( v ) {
		return ( ( v === 100 ) ? '100' : ( Math.floor( v*10 )/10 ).toFixed( 1 ) )+'%';
	}
	function load() {
		try {
			return JSON.parse( sessionStorage.getItem( KEY ) ) || { 'open': {}, 'q': '', 'top': 0 };
		} catch ( e ) {
			return { 'open': {}, 'q': '', 'top': 0 };
		}
	}
	function save() {
		try { sessionStorage.setItem( KEY, JSON.stringify( state ) ); } catch ( e ) {}
	}
	function shortcutsOff() {
		try { return localStorage.getItem( KEY+'-keys' ) === 'off'; } catch ( e ) { return false; }
	}
	function index( list ) {
		var parts, parent, p, i, j;
		PKGS = {};
		CHILDREN = { '': [] };
		for ( i = 0; i < list.length; i++ ) {
			PKGS[ list[i][0] ] = list[i];
		}
		for ( i = 0; i < list.length; i++ ) {
			parts = list[i][0].split( '/' );
			parent = '';
			for ( j = 0; j < parts.length; j++ ) {
				p = ( parent ) ? parent+'/'+parts[j] : parts[j];
				if ( !CHILDREN[ p ] ) {
					CHILDREN[ p ] = [];
					CHILDREN[ parent ].push( p );
				}
				parent = p;
			}
		}
	}
	// Given a path such as `math/base/special/abs/lib/main.js.html`, find the package it belongs to:
	function pkgOf( path ) {
		path = path.replace( /\/?(index\.html)?$/, '' );
		while ( path && !PKGS[ path ] ) {
			path = path.substring( 0, Math.max( path.lastIndexOf( '/' ), 0 ) );
		}
		return path;
	}

	function Panel( opts ) {
		var host = document.createElement( 'div' );
		var root = host.attachShadow({ 'mode': 'open' });
		var self = this;
		host.id = 'coverage-panel';
		root.append(
			el( 'style', {}, [ CSS ] ),
			el( 'nav', { 'aria-label': 'Packages' }, [
				el( 'div', { 'class': 'head' }, [
					el( 'a', { 'class': 'title', 'href': ROOT }, [ 'stdlib coverage' ] ),
					el( 'label', { 'for': 'q' }, [ 'Filter packages' ] ),
					el( 'input', { 'id': 'q', 'type': 'search', 'autocomplete': 'off', 'spellcheck': 'false' } ),
					el( 'p', { 'class': 'count', 'role': 'status' } )
				]),
				el( 'div', { 'class': 'list' } )
			])
		);
		if ( opts.shortcuts ) {
			root.querySelector( 'nav' ).append( el( 'div', { 'class': 'foot' }, [
				el( 'label', {}, [ el( 'input', { 'type': 'checkbox', 'id': 'keys' } ), ' Report shortcuts (n, j, b, k, p)' ] )
			]) );
		}
		this.host = host;
		this.opts = opts;
		this.current = opts.current;
		this.list = root.querySelector( '.list' );
		this.input = root.querySelector( '#q' );
		this.count = root.querySelector( '.count' );
		this.input.value = state.q;
		this.input.addEventListener( 'input', function onInput() {
			state.q = self.input.value;
			state.top = 0;
			save();
			self.render();
			self.list.scrollTop = 0;
		});
		this.list.addEventListener( 'scroll', function onScroll() {
			state.top = self.list.scrollTop;
			save();
		}, { 'passive': true } );
		this.list.addEventListener( 'click', function onClick( ev ) {
			var b = ev.target.closest( 'button.t' );
			var a = ev.target.closest( 'a' );
			var p;
			if ( b ) {
				p = b.getAttribute( 'data-p' );
				state.open[ p ] = !state.open[ p ];
				save();
				self.render();
				root.querySelector( 'button.t[data-p="'+p+'"]' ).focus();
			} else if ( a && opts.onSelect && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && ev.button === 0 ) {
				ev.preventDefault();
				opts.onSelect( a.getAttribute( 'data-p' ) );
			}
		});
		if ( opts.shortcuts ) {
			root.querySelector( '#keys' ).checked = !shortcutsOff();
			root.querySelector( '#keys' ).addEventListener( 'change', function onChange( ev ) {
				localStorage.setItem( KEY+'-keys', ( ev.target.checked ) ? 'on' : 'off' );
			});
		}
	}
	Panel.prototype.setCurrent = function setCurrent( p, reveal ) {
		var parts = p.split( '/' );
		var i;
		this.current = p;
		for ( i = 1; i < parts.length; i++ ) {
			state.open[ parts.slice( 0, i ).join( '/' ) ] = true;
		}
		save();
		this.render();
		if ( reveal ) {
			this.reveal();
		}
	};
	Panel.prototype.reveal = function reveal() {
		var el = this.list.querySelector( '.active' );
		var a, b;
		if ( !el ) {
			return;
		}
		a = el.getBoundingClientRect();
		b = this.list.getBoundingClientRect();
		if ( a.top < b.top || a.bottom > b.bottom ) {
			this.list.scrollTop += a.top - b.top - ( b.height / 3 );
		}
	};
	Panel.prototype.row = function row( p, label, level, toggle ) {
		var active = ( p === this.current );
		var attrs;
		var kids;
		var d = PKGS[ p ];
		if ( toggle && CHILDREN[ p ].length ) {
			kids = [ el( 'button', { 'class': 't', 'data-p': p, 'aria-expanded': Boolean( state.open[ p ] ), 'aria-label': p+' packages' }, [ ( state.open[ p ] ) ? '\u2013' : '+' ] ) ];
		} else {
			kids = [ el( 'span', { 'class': 'sp' } ) ];
		}
		if ( d ) {
			attrs = { 'data-p': p, 'href': this.opts.href( p ), 'title': p };
			if ( active ) {
				attrs[ 'aria-current' ] = 'page';
			}
			kids.push( el( 'a', attrs, [ label ] ) );
			if ( d[1] !== null ) {
				kids.push( el( 'span', { 'class': ( d[1] < 90 ) ? 'pct low' : 'pct' }, [ percent( d[1] ) ] ) );
			}
		} else {
			kids.push( el( 'span', { 'class': 'txt', 'title': p+' (namespace without its own report)' }, [ label ] ) );
		}
		return el( 'div', { 'class': ( active ) ? 'row active' : 'row', 'style': 'padding-left:'+( 4+( level*12 ) )+'px' }, kids );
	};
	Panel.prototype.tree = function tree( parent, level ) {
		var self = this;
		return el( 'ul', {}, CHILDREN[ parent ].map( function each( p ) {
			var li = el( 'li', {}, [ self.row( p, p.substring( p.lastIndexOf( '/' )+1 ), level, true ) ] );
			if ( state.open[ p ] && CHILDREN[ p ].length ) {
				li.append( self.tree( p, level+1 ) );
			}
			return li;
		}) );
	};
	Panel.prototype.render = function render() {
		var q = state.q.trim().toLowerCase();
		var self = this;
		var hits;
		if ( q ) {
			hits = Object.keys( PKGS ).filter( function has( p ) { return p.indexOf( q ) !== -1; } );
			this.count.textContent = hits.length+' package'+( ( hits.length === 1 ) ? '' : 's' )+( ( hits.length > 200 ) ? ', first 200 shown' : '' );
			this.list.replaceChildren( el( 'ul', {}, hits.slice( 0, 200 ).map( function each( p ) {
				return el( 'li', {}, [ self.row( p, p, 0, false ) ] );
			}) ) );
		} else {
			this.count.textContent = Object.keys( PKGS ).length+' packages';
			this.list.replaceChildren( this.tree( '', 0 ) );
		}
	};
	Panel.prototype.mount = function mount( parent ) {
		var top = state.top;
		parent.appendChild( this.host );
		this.setCurrent( this.current );
		this.list.scrollTop = top;
		this.reveal();
	};

	function getList( clbk ) {
		var c;
		try { c = sessionStorage.getItem( KEY+'-list' ); } catch ( e ) {}
		if ( c ) {
			index( JSON.parse( c ) );
			return clbk();
		}
		fetch( ROOT+'panel-prototype/packages.json' ).then( function ok( r ) { return r.text(); } ).then( function got( t ) {
			try { sessionStorage.setItem( KEY+'-list', t ); } catch ( e ) {}
			index( JSON.parse( t ) );
			clbk();
		});
	}

	window.CoveragePanel = { 'Panel': Panel, 'MODE': MODE, 'el': el, 'percent': percent, 'getList': getList, 'pkgOf': pkgOf, 'ROOT': ROOT, 'packages': function packages() { return PKGS; } };

	if ( MODE === 'app' ) {
		return;
	}

	// OPTION B: we are running inside an existing report page...

	// Runs before the report's own scripts, so we decide which key presses they get to see:
	window.addEventListener( 'keydown', function onKey( ev ) {
		if ( 'njbkpNJBKP'.indexOf( ev.key ) === -1 ) {
			return;
		}
		if ( shortcutsOff() || ev.ctrlKey || ev.metaKey || ev.altKey || ( ev.target && ev.target.id === 'coverage-panel' ) ) {
			ev.stopImmediatePropagation();
		}
	});
	document.head.append( el( 'style', {}, [ '@media (min-width:761px){body{padding-left:'+WIDTH+'px}}@media (max-width:760px){#coverage-panel{display:none!important}}' ] ) );
	getList( function ready() {
		function go() {
			new Panel({
				'current': pkgOf( decodeURIComponent( location.pathname.substring( ROOT.length ) ) ),
				'shortcuts': true,
				'href': function href( p ) { return ROOT+p+'/'; }
			}).mount( document.body );
		}
		var o;
		if ( document.body ) {
			return go();
		}
		o = new MutationObserver( function seen() {
			if ( document.body ) {
				o.disconnect();
				go();
			}
		});
		o.observe( document.documentElement, { 'childList': true } );
	});
})();
