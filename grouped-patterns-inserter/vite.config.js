import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const fromRoot = ( path ) => fileURLToPath( new URL( path, import.meta.url ) );

/**
 * The ideas this prototype explores are changes to DataViews that the
 * published package doesn't have. Rather than fake DataViews, this swaps the
 * modules those changes live in for local copies carrying them. Every other
 * part of DataViews is the real, untouched package.
 *
 * - `groupBy.isCollapsible`, in the grid layout:
 *   `src/dataviews/grid/index.jsx`
 * - `showReset` on `DataViews.Filters`: `src/dataviews/filters/index.jsx`
 */
const DATAVIEWS = '@wordpress/dataviews/build-module/components/';
const swaps = [
	{
		source: './grid/index.mjs',
		importer: DATAVIEWS + 'dataviews-layouts/index.mjs',
		replacement: fromRoot( './src/dataviews/grid/index.jsx' ),
	},
	{
		// Imported by both the filters' index and the toggled filters.
		source: './filters.mjs',
		importer: DATAVIEWS + 'dataviews-filters/',
		replacement: fromRoot( './src/dataviews/filters/index.jsx' ),
	},
];

function swapDataViewsModules() {
	return {
		name: 'swap-dataviews-modules',
		enforce: 'pre',
		resolveId( source, importer ) {
			const swap = swaps.find(
				( candidate ) =>
					candidate.source === source &&
					importer?.includes( candidate.importer )
			);
			return swap ? swap.replacement : null;
		},
	};
}

export default defineConfig( {
	// Relative asset paths so the SAME build works both at the Vercel root and
	// under a subpath (e.g. prototypes.fvm.house/grouped-patterns-inserter/).
	// Safe here: the prototype has no client-side routing.
	base: './',
	plugins: [ swapDataViewsModules(), react() ],
	// Pinned so the port never drifts away from .claude/launch.json.
	server: { port: 5177, strictPort: true },
	resolve: {
		alias: {
			// Lets the swapped modules import their siblings from inside the
			// package (the composite grid, selection hooks, the filter chip…),
			// which the package's `exports` map doesn't expose.
			'dataviews-internals': fromRoot(
				'./node_modules/@wordpress/dataviews/build-module'
			),
		},
		// Prevent duplicate React instances when @wordpress packages internally
		// import their own copy.
		dedupe: [ 'react', 'react-dom', '@wordpress/element' ],
	},
	optimizeDeps: {
		// The dev server normally pre-bundles each dependency into one file,
		// which would hide the swapped modules from the plugin above. Serving
		// DataViews unbundled keeps the swaps working in dev exactly as it does
		// in the production build. (`dataviews-internals` is the same package
		// reached through the alias above; left out, the dev server would
		// bundle a second copy of DataViews' internals for the swapped files,
		// cutting them off from the real component's state.)
		exclude: [ '@wordpress/dataviews', 'dataviews-internals' ],
		// Its own dependencies still need pre-bundling, and Vite can no
		// longer discover them by scanning, so they are listed here.
		include: [
			'@wordpress/a11y',
			'@wordpress/components',
			'@wordpress/compose',
			'@wordpress/data',
			'@wordpress/date',
			'@wordpress/deprecated',
			'@wordpress/element',
			'@wordpress/i18n',
			'@wordpress/icons',
			'@wordpress/kebab-case',
			'@wordpress/keycodes',
			'@wordpress/react-inert-value',
			'@wordpress/ui',
			'@wordpress/warning',
			'@ariakit/react',
			'@date-fns/tz',
			'clsx',
			'colord',
			'date-fns',
			'deepmerge',
			'fast-deep-equal/es6/index.js',
			'remove-accents',
		],
	},
} );
