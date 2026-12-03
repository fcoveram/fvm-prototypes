/*
 * A copy of DataViews' grid layout — in Gutenberg,
 * `packages/dataviews/src/components/dataviews-layouts/grid/index.tsx`, as
 * published in `@wordpress/dataviews` 22.1 — with ONE proposed addition:
 *
 *     view.groupBy.isCollapsible
 *
 * When that option is set, each group header becomes a button that expands or
 * collapses the items in its group. Without it, groups render exactly as they
 * do today. Everything the proposal adds is marked "isCollapsible" below; the
 * rest of the file is the published source with its type annotations removed.
 *
 * Checked against Gutenberg trunk on 2026-12-02 (bb750ca516): the group
 * markup this proposal touches is identical there. Trunk differs from 22.1
 * only in how focus returns to the bulk-selection checkbox, which relies on
 * a hook that is not published yet.
 *
 * `vite.config.js` swaps this file in for the package's own grid layout.
 */
import clsx from 'clsx';
import { Spinner as WCSpinner } from '@wordpress/components';
import { useEffect, useRef, useState } from '@wordpress/element';
import { __, isRTL, sprintf } from '@wordpress/i18n';
import { chevronDown, chevronLeft, chevronRight } from '@wordpress/icons';
import { inertValue } from '@wordpress/react-inert-value';
import { Button, Collapsible, Stack, Text } from '@wordpress/ui';
import getDataByGroup from 'dataviews-internals/components/dataviews-layouts/utils/get-data-by-group.mjs';
import useSelectionProps from 'dataviews-internals/components/dataviews-layouts/utils/use-selection-props.mjs';
import {
	BulkActionToolbar,
	hasAPossibleBulkAction,
	useSomeItemHasAPossibleBulkAction,
} from 'dataviews-internals/components/dataviews-bulk-actions/index.mjs';
import CompositeGrid from 'dataviews-internals/components/dataviews-layouts/grid/composite-grid.mjs';
import { useDelayedLoading } from 'dataviews-internals/hooks/use-delayed-loading.mjs';
import './style.css';

function ViewGrid( {
	actions,
	data,
	fields,
	getItemId,
	isLoading,
	onChangeSelection,
	onClickItem,
	isItemClickable,
	renderItemLink,
	selection,
	view,
	className,
	empty,
} ) {
	const [ isActionInProgress, setIsActionInProgress ] = useState( false );
	// isCollapsible: the names of the groups the user has collapsed. This is
	// UI state, deliberately not stored in the view, so a group stays
	// collapsed while the user searches or changes a filter, and every group
	// starts expanded.
	const [ collapsedGroups, setCollapsedGroups ] = useState(
		() => new Set()
	);
	const selectionCheckboxRef = useRef( null );
	const bulkActionsRef = useRef( null );
	const hadSelectionRef = useRef( false );
	const hasSelection = selection.length > 0;
	useEffect( () => {
		const ownerDocument = bulkActionsRef.current?.ownerDocument;
		if (
			hadSelectionRef.current &&
			! hasSelection &&
			( ownerDocument?.activeElement === ownerDocument?.body ||
				bulkActionsRef.current?.contains(
					ownerDocument?.activeElement ?? null
				) )
		) {
			selectionCheckboxRef.current?.focus();
		}
		hadSelectionRef.current = hasSelection;
	}, [ hasSelection ] );
	const isDelayedLoading = useDelayedLoading( !! isLoading );
	const hasData = !! data?.length;
	const groupField = view.groupBy?.field
		? fields.find( ( f ) => f.id === view.groupBy?.field )
		: null;
	const dataByGroup = groupField ? getDataByGroup( data, groupField ) : null;
	const isInfiniteScroll = view.infiniteScrollEnabled && ! dataByGroup;
	// The selection hook must see every selectable item in render order so a
	// Shift+Click range can span groups and share a single anchor. Each
	// CompositeGrid renders one group, so derive it here from the flattened
	// group order rather than inside CompositeGrid.
	const orderedData = dataByGroup
		? Array.from( dataByGroup.values() ).flat()
		: data;
	const { getSelectionProps } = useSelectionProps( {
		data: orderedData,
		getItemId,
		isItemSelectable: ( item ) => hasAPossibleBulkAction( actions, item ),
		selection,
		onChangeSelection,
		selectionMode: 'multi',
		shouldSelectOnClick: false,
	} );
	const hasBulkActions = useSomeItemHasAPossibleBulkAction( actions, data );
	if ( ! hasData && ! isActionInProgress ) {
		return (
			<div
				className={ clsx( 'dataviews-no-results', {
					'is-refreshing': isDelayedLoading,
				} ) }
			>
				{ empty }
			</div>
		);
	}
	const gridProps = {
		className: clsx( className, {
			'is-refreshing': ! isInfiniteScroll && isDelayedLoading,
		} ),
		inert: ! isInfiniteScroll && !! isLoading,
		isLoading,
		view,
		fields,
		selection,
		onChangeSelection,
		onClickItem,
		isItemClickable,
		renderItemLink,
		getItemId,
		actions,
		getSelectionProps,
	};
	const getGroupLabel = ( groupName ) =>
		view.groupBy?.showLabel === false
			? groupName
			: sprintf(
					// translators: 1: The label of the field e.g. "Date". 2: The value of the field, e.g.: "May 2022".
					__( '%1$s: %2$s' ),
					groupField.label,
					groupName
			  );
	// isCollapsible: collapsed groups point their arrow "forward", which is
	// left in right-to-left languages.
	const collapsedIcon = isRTL() ? chevronLeft : chevronRight;
	return (
		<>
			{ ( hasBulkActions || isActionInProgress ) && (
				<div
					ref={ bulkActionsRef }
					className="dataviews-view-grid__bulk-actions-header"
					inert={ inertValue( !! isLoading ) }
				>
					<BulkActionToolbar
						selectionCheckboxRef={ selectionCheckboxRef }
						onActionInProgressChange={ setIsActionInProgress }
					/>
				</div>
			) }
			{
				// Render multiple groups.
				hasData && groupField && dataByGroup && (
					<Stack direction="column" gap="lg">
						{ Array.from( dataByGroup.entries() ).map(
							( [ groupName, groupItems ] ) => {
								// Today's markup, untouched.
								if ( ! view.groupBy?.isCollapsible ) {
									return (
										<Stack
											direction="column"
											key={ groupName }
											gap="sm"
										>
											<h3 className="dataviews-view-grid__group-header">
												{ getGroupLabel( groupName ) }
											</h3>
											<CompositeGrid
												{ ...gridProps }
												data={ groupItems }
												isInfiniteScroll={ false }
											/>
										</Stack>
									);
								}

								// isCollapsible: the same group, built from
								// the Design System `Collapsible`. The header
								// keeps its heading level and wraps a button
								// reading "Label [arrow]".
								const isOpen =
									! collapsedGroups.has( groupName );
								return (
									<Collapsible.Root
										key={ groupName }
										render={
											<Stack
												direction="column"
												gap="sm"
											/>
										}
										open={ isOpen }
										onOpenChange={ ( open ) =>
											setCollapsedGroups( ( prev ) => {
												const next = new Set( prev );
												if ( open ) {
													next.delete( groupName );
												} else {
													next.add( groupName );
												}
												return next;
											} )
										}
									>
										<h3 className="dataviews-view-grid__group-header is-collapsible">
											<Collapsible.Trigger
												render={
													<Button
														variant="minimal"
														tone="neutral"
														size="compact"
													/>
												}
											>
												{ /* The label takes its type
												     style from the Design
												     System `Text`. `heading-lg`
												     is the size and weight
												     group headers already
												     have, so a collapsible
												     header reads like any
												     other. */ }
												<Text variant="heading-lg">
													{ getGroupLabel( groupName ) }
												</Text>
												<Button.Icon
													icon={
														isOpen
															? chevronDown
															: collapsedIcon
													}
												/>
											</Collapsible.Trigger>
										</h3>
										<Collapsible.Panel>
											<CompositeGrid
												{ ...gridProps }
												data={ groupItems }
												isInfiniteScroll={ false }
											/>
										</Collapsible.Panel>
									</Collapsible.Root>
								);
							}
						) }
					</Stack>
				)
			}
			{
				// Render a single grid with all data.
				! dataByGroup && (
					<CompositeGrid
						{ ...gridProps }
						data={ data }
						isInfiniteScroll={ !! isInfiniteScroll }
					/>
				)
			}
			{ isInfiniteScroll && isLoading && (
				<p className="dataviews-loading-more">
					<WCSpinner />
				</p>
			) }
		</>
	);
}

export default ViewGrid;
