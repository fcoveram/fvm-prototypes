/*
 * A copy of DataViews' filter row — in Gutenberg,
 * `packages/dataviews/src/components/dataviews-filters/filters.tsx`, as
 * published in `@wordpress/dataviews` 22.1 — with ONE proposed addition:
 *
 *     <DataViews.Filters showReset={ false } />
 *
 * Today the row always ends with a "Reset" button, which clears the search
 * and every filter. That suits a full DataViews screen, where filters come
 * and go. It is redundant in a small composition like this sidebar: the only
 * filter is a primary one, whose chip already has its own ✕, and the search
 * field has its own clear button. `showReset` (default `true`, so nothing
 * changes for existing screens) lets a composition leave the button out.
 *
 * `vite.config.js` swaps this file in for the package's own filter row.
 */
import clsx from 'clsx';
import { memo, useContext, useRef } from '@wordpress/element';
import { Stack } from '@wordpress/ui';
import Filter from 'dataviews-internals/components/dataviews-filters/filter.mjs';
import AddFilter from 'dataviews-internals/components/dataviews-filters/add-filter.mjs';
import ResetFilters from 'dataviews-internals/components/dataviews-filters/reset-filters.mjs';
import useFilters from 'dataviews-internals/components/dataviews-filters/use-filters.mjs';
import DataViewsContext from 'dataviews-internals/components/dataviews-context/index.mjs';

function Filters( { className, showReset = true } ) {
	const { fields, view, onChangeView, openedFilter, setOpenedFilter } =
		useContext( DataViewsContext );
	const addFilterRef = useRef( null );
	const filters = useFilters( fields, view );
	const addFilter = (
		<AddFilter
			key="add-filter"
			filters={ filters }
			view={ view }
			onChangeView={ onChangeView }
			ref={ addFilterRef }
			setOpenedFilter={ setOpenedFilter }
		/>
	);
	const visibleFilters = filters.filter( ( filter ) => filter.isVisible );
	if ( visibleFilters.length === 0 ) {
		return null;
	}
	const filterComponents = [
		...visibleFilters.map( ( filter ) => {
			return (
				<Filter
					key={ filter.field }
					filter={ filter }
					view={ view }
					fields={ fields }
					onChangeView={ onChangeView }
					addFilterRef={ addFilterRef }
					openedFilter={ openedFilter }
				/>
			);
		} ),
		addFilter,
	];
	// showReset: the only change to this file.
	if ( showReset ) {
		filterComponents.push(
			<ResetFilters
				key="reset-filters"
				filters={ filters }
				view={ view }
				onChangeView={ onChangeView }
			/>
		);
	}
	return (
		<Stack
			direction="row"
			justify="flex-start"
			gap="sm"
			wrap="wrap"
			className={ clsx( 'dataviews-filters__summary', className ) }
		>
			{ filterComponents }
		</Stack>
	);
}

export default memo( Filters );
