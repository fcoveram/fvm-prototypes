import { useMemo, useState } from 'react';
import { SearchControl } from '@wordpress/components';
import { DataViews, filterSortAndPaginate } from '@wordpress/dataviews';
import { Stack, Text } from '@wordpress/ui';

const defaultLayouts = { grid: {} };
const getItemId = ( item ) => String( item.id );
const isItemClickable = () => true;
// Cards behave like insertable items; nothing is inserted in the prototype.
const onClickItem = () => {};

/*
 * DUMMY PAGINATION. The footer shows the pager the inserter has on trunk, so
 * the sidebar reads as the real thing, but the prototype is about the search
 * and filter flow: every matching item is always listed, and the pager only
 * pretends there are more pages of the same size. Changing page changes the
 * numbers in the footer and nothing else.
 */
const DUMMY_PAGES = 4;

// A filter with `isRequired` always has a value: clearing it puts its
// default back.
function keepRequiredFilters( viewFilters = [], filters ) {
	const missing = filters.filter(
		( { id, isRequired } ) =>
			isRequired &&
			! viewFilters.some(
				( filter ) => filter.field === id && filter.value !== undefined
			)
	);
	if ( missing.length === 0 ) {
		return viewFilters;
	}
	return [
		...viewFilters.filter(
			( filter ) => ! missing.some( ( { id } ) => id === filter.field )
		),
		...missing.map( ( { id, defaultValue } ) => ( {
			field: id,
			operator: 'is',
			value: defaultValue,
		} ) ),
	];
}

/*
 * The idea this prototype explores, as one reusable view: a search field,
 * filters that are always shown, and the items in one column, optionally in
 * groups that can be collapsed. The Patterns and Media tabs are both this
 * component with different data.
 *
 * - `items`      what to list: `{ id, title, previewRatio }`, an optional
 *                `previewUrl`, plus one property per filter and, when
 *                grouped, the property named by `group.id`.
 * - `filters`    the filters:
 *                `[ { id, label, options, defaultValue, isRequired? } ]`.
 *                Each takes one value at a time. With `isRequired` it can't
 *                be left empty. DataViews orders the chips by label.
 * - `group`      optional: the field to group by, `{ id, label }`. Groups are
 *                alphabetical. Without it the items are one plain list.
 * - `searchLabel`    the search field's label and placeholder.
 * - `footer`     what closes the view, under the pager: the tab's button.
 */
export default function Library( {
	items,
	filters,
	group,
	searchLabel,
	footer,
} ) {
	const fields = useMemo(
		() => [
			{
				id: 'preview',
				label: 'Preview',
				// The item's image, or a plain gray block when it has none.
				// Either way its shape comes from the item, so a card has
				// its final height before the image arrives. The image has
				// no text alternative: the title is right under it.
				render: ( { item } ) =>
					item.previewUrl ? (
						<img
							className="library-preview"
							style={ { aspectRatio: item.previewRatio } }
							src={ item.previewUrl }
							alt=""
							loading="lazy"
						/>
					) : (
						<div
							className="library-preview"
							style={ { aspectRatio: item.previewRatio } }
						/>
					),
				enableSorting: false,
				filterBy: false,
			},
			{
				id: 'title',
				label: 'Title',
				enableGlobalSearch: true,
				filterBy: false,
			},
			...( group
				? [
						{
							// The value is the group's label itself
							// ("Headers"), because group headers show the
							// raw value.
							id: group.id,
							label: group.label,
							filterBy: false,
						},
				  ]
				: [] ),
			...filters.map( ( { id, label, options } ) => ( {
				id,
				label,
				elements: options,
				// A primary filter is always shown: clearing it empties the
				// value but keeps the chip, so a value can be picked again.
				// With no filter toggle in this layout, a plain filter would
				// vanish for good.
				filterBy: { operators: [ 'is' ], isPrimary: true },
				enableSorting: false,
			} ) ),
		],
		[ group, filters ]
	);

	const [ view, setView ] = useState( () => ( {
		type: 'grid',
		search: '',
		page: 1,
		perPage: 100, // Show everything: pages would split groups.
		filters: filters.map( ( { id, defaultValue } ) => ( {
			field: id,
			operator: 'is',
			value: defaultValue,
		} ) ),
		fields: [],
		titleField: 'title',
		mediaField: 'preview',
		...( group && {
			groupBy: {
				field: group.id,
				direction: 'asc',
				showLabel: false,
				// The proposed option. See `src/dataviews/grid/index.jsx`.
				isCollapsible: true,
			},
		} ),
	} ) );
	const onChangeView = ( nextView ) =>
		setView( {
			...nextView,
			filters: keepRequiredFilters( nextView.filters, filters ),
		} );

	// Dummy pagination: the list is always worked out for page 1, whatever
	// page the pager is on.
	const { data } = useMemo(
		() => filterSortAndPaginate( items, { ...view, page: 1 }, fields ),
		[ items, view, fields ]
	);
	const paginationInfo = useMemo(
		() => ( {
			totalItems: data.length * DUMMY_PAGES,
			totalPages: DUMMY_PAGES,
		} ),
		[ data.length ]
	);
	// "1–8 of 32", as the inserter's Media tab words it on trunk.
	const firstItem = ( view.page - 1 ) * data.length + 1;
	const range =
		data.length > 0
			? `${ firstItem }–${ firstItem + data.length - 1 } of ${
					paginationInfo.totalItems
			  }`
			: undefined;

	return (
		<DataViews
			data={ data }
			fields={ fields }
			view={ view }
			onChangeView={ onChangeView }
			paginationInfo={ paginationInfo }
			defaultLayouts={ defaultLayouts }
			getItemId={ getItemId }
			isItemClickable={ isItemClickable }
			onClickItem={ onClickItem }
		>
			<Stack
				direction="column"
				gap="md"
				className="library__controls"
			>
				{ /* `DataViews.Search` is fixed at the compact size (32px), so
				     this is the control it wraps, `SearchControl`, at its
				     default size (40px) and writing to the same `view.search`. */ }
				<SearchControl
					label={ searchLabel }
					placeholder={ searchLabel }
					value={ view.search }
					onChange={ ( search ) =>
						setView( ( current ) => ( {
							...current,
							search,
							page: 1,
						} ) )
					}
				/>
				{ /* The proposed option. See `src/dataviews/filters/index.jsx`. */ }
				<DataViews.Filters showReset={ false } />
			</Stack>
			<DataViews.Layout />
			{ /* The footer as the inserter's Media tab has it on trunk: the
			     range and the pager on one row, the tab's button under it. */ }
			<Stack
				direction="column"
				gap="lg"
				className="library__footer"
			>
				{ range && (
					<Stack
						direction="row"
						justify="space-between"
						align="center"
						gap="sm"
					>
						<Text
							variant="body-sm"
							className="library__range"
						>
							{ range }
						</Text>
						<DataViews.Pagination />
					</Stack>
				) }
				{ footer }
			</Stack>
		</DataViews>
	);
}
