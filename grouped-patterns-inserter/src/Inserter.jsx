import { Button } from '@wordpress/components';
import { Tabs, Text } from '@wordpress/ui';
import Library from './Library.jsx';
import { patterns, patternGroup, patternFilters } from './data/patterns.js';
import { media, mediaFilters } from './data/media.js';

/*
 * The button that closes a tab: full width, leading out of the sidebar, as
 * the inserter has today ("Explore all patterns" opens the patterns modal,
 * "Open Media Library" the media modal). It is the inserter's own button:
 * `@wordpress/components`, secondary, 40px. Nothing opens here.
 */
function FooterButton( { children } ) {
	return (
		<Button
			__next40pxDefaultSize
			variant="secondary"
			className="inserter__footer-button"
		>
			{ children }
		</Button>
	);
}

/*
 * The block inserter's sidebar, with its three tabs. Patterns and Media are
 * the same view with different data: Patterns in collapsible groups, Media
 * as one plain list of a single type. Blocks is a placeholder, since the idea
 * is not about it.
 *
 * Panels stay mounted, so each tab keeps its search, filters and collapsed
 * groups while you visit another.
 */
export default function Inserter() {
	return (
		<Tabs.Root defaultValue="patterns" className="inserter">
			{ /* The tab list is only as wide as its tabs; this row carries
			     the divider across the whole sidebar. */ }
			<div className="inserter__tabs">
				<Tabs.List aria-label="Inserter">
					<Tabs.Tab value="blocks">Blocks</Tabs.Tab>
					<Tabs.Tab value="patterns">Patterns</Tabs.Tab>
					<Tabs.Tab value="media">Media</Tabs.Tab>
				</Tabs.List>
			</div>
			<Tabs.Panel
				value="blocks"
				keepMounted
				className="inserter__panel is-placeholder"
			>
				<Text variant="body-md">Blocks content</Text>
			</Tabs.Panel>
			{ /* These panels hold controls, so focus goes straight to the
			     first one instead of stopping on the panel itself. */ }
			<Tabs.Panel
				value="patterns"
				keepMounted
				tabIndex={ -1 }
				className="inserter__panel"
			>
				<Library
					items={ patterns }
					filters={ patternFilters }
					group={ patternGroup }
					searchLabel="Search patterns"
					footer={
						<FooterButton>Explore all patterns</FooterButton>
					}
				/>
			</Tabs.Panel>
			<Tabs.Panel
				value="media"
				keepMounted
				tabIndex={ -1 }
				className="inserter__panel"
			>
				<Library
					items={ media }
					filters={ mediaFilters }
					searchLabel="Search media"
					footer={
						<FooterButton>Open Media Library</FooterButton>
					}
				/>
			</Tabs.Panel>
		</Tabs.Root>
	);
}
