# WPDS components referenced — Grouped Patterns Inserter

Which WordPress Design System components this prototype is built from, and why.
Source: the user's brief ("DataViews collapsible groups + grouped Patterns
inserter") and follow-up requests in the same session. No Figma design was
provided.

Verified through the `wordpress-design-system` MCP (`get_components`,
`get_component_details`, `get_design_tokens`, `get_patterns`), most recently on
3 December 2026, with component APIs and token values confirmed against the
installed packages. None of the MCP's six patterns covers this interaction, so
the prototype works from the components.

One limit of that check: the MCP documents a single `Button`, the one from
`@wordpress/components`. The header uses the `@wordpress/ui` `Button` (the brief
asks for it, and DataViews itself is built on `@wordpress/ui`), so its
`variant` / `tone` / `size` props and `Button.Icon` were confirmed against the
installed package's source instead. Both Buttons describe `compact` the same
way: the size for toggle buttons.

**Stack:** `@wordpress/dataviews` 22.1, `@wordpress/ui` 0.27,
`@wordpress/components` 45, `@wordpress/theme` 5, `@wordpress/icons` 21 — the
latest published release of each (18 November 2026).

Also checked against Gutenberg trunk on 2 December 2026, for changes merged
since that release. Nothing there adds collapsible groups, and the group markup
this prototype changes is the same on trunk. Two merged conventions are followed
in the proposal's CSS: logical properties only (now enforced by Stylelint in the
package), and room for focus rings sized from `--wpds-border-width-focus`.

## The inserter and its tabs

| Component | Package | Used for | Source |
| --- | --- | --- | --- |
| `Tabs.Root` | `@wordpress/ui` | The inserter sidebar; opens on Patterns. | User request |
| `Tabs.List` / `Tabs.Tab` | `@wordpress/ui` | The Blocks, Patterns and Media tabs (default variant). | User request |
| `Tabs.Panel` | `@wordpress/ui` | One per tab, `keepMounted` so a tab keeps its search, source and collapsed groups while another is open. The two panels with controls take `tabIndex={ -1 }`, as the Tabs docs show for panels whose first child is focusable. | User request |
| `Text` | `@wordpress/ui` | The Blocks tab's "Blocks content" label (`body-md`). | User request |
| `Button` | `@wordpress/components` | The large button that closes the Patterns and Media tabs: `variant="secondary"` with `__next40pxDefaultSize`, as the inserter's own "Explore all patterns" and "Open Media Library" buttons are. | User request |

## The shared view (Patterns and Media)

| Component | Package | Used for | Source |
| --- | --- | --- | --- |
| `DataViews` | `@wordpress/dataviews` | Each tab's content, used in free composition (children) so only the parts the design needs are rendered. | User brief |
| `SearchControl` | `@wordpress/components` | The "Search patterns" / "Search media" field at its default size (40px), reading and writing `view.search`. It stands in for `DataViews.Search`, which wraps this same control but fixes it at `compact` (32px). | User request |
| `DataViews.Filters` | `@wordpress/dataviews` | The filter chips — "Source" in both tabs, plus "Media type" in Media — rendered directly — `DataViews.FiltersToggle` is deliberately left out. Takes the proposed `showReset={ false }`. | User brief |
| `DataViews.Layout` | `@wordpress/dataviews` | The grouped grid of pattern cards (`view.type: 'grid'`, `view.groupBy`). | User brief |
| `filterSortAndPaginate` | `@wordpress/dataviews` | Applies search, the filters and group sorting to each tab's items. | User brief |
| `Stack` | `@wordpress/ui` | The padded column holding the search field and the filter row; and the footer's column and its range-and-pager row. | User brief |
| `DataViews.Pagination` | `@wordpress/dataviews` | The pager in the footer ("Page 1 of 4", previous, next), placed as the inserter's Media tab places it on Gutenberg trunk. A dummy: it is given made-up totals. | User request |
| `Text` | `@wordpress/ui` | The range beside the pager ("1–10 of 40"), `body-sm`. | User request |

## The collapsible group header (the proposed `groupBy.isCollapsible`)

| Component | Package | Used for | Source |
| --- | --- | --- | --- |
| `Collapsible.Root` | `@wordpress/ui` | One per group, controlled (`open` / `onOpenChange`) from a set of collapsed group names kept in the grid layout's state. | User brief |
| `Collapsible.Trigger` | `@wordpress/ui` | The header button; rendered *as* a Design System `Button` through `render`. Supplies `aria-expanded` and `aria-controls`. | User brief |
| `Collapsible.Panel` | `@wordpress/ui` | Wraps the group's grid of cards. | User brief |
| `Button` | `@wordpress/ui` | The header's look: `variant="minimal" tone="neutral" size="compact"`. It reads "Label [arrow]"; the item count the brief had was removed on request. | User brief |
| `Text` | `@wordpress/ui` | The header label's type style, `variant="heading-lg"` — the same size and weight DataViews group headers already have (15px, emphasis), so no font is set in CSS. | User request |
| `Button.Icon` | `@wordpress/ui` | The arrow at the end of the header. | User brief |
| `Stack` | `@wordpress/ui` | Spacing between a header and its cards, as the grid layout already does. | Existing DataViews markup |

## Icons

| Icon | Package | Used for |
| --- | --- | --- |
| `chevronDown` | `@wordpress/icons` | An expanded group. |
| `chevronRight` | `@wordpress/icons` | A collapsed group. |
| `chevronLeft` | `@wordpress/icons` | A collapsed group in right-to-left languages. |

## Design tokens

| Token | Where |
| --- | --- |
| `--wpds-color-background-surface-neutral-weak` | The previews without an image (audio), behind an image while it loads, and the stage behind the sidebar. |
| `--wpds-color-background-surface-neutral-strong` | The sidebar — the surface DataViews draws itself on, so tabs and content read as one. |
| `--wpds-color-stroke-surface-neutral`, `--wpds-border-width-xs` | The sidebar's border, the divider under the tabs and the one above the footer. |
| `--wpds-color-foreground-content-neutral-weak` | The range beside the pager. |
| `--wpds-dimension-padding-lg` | The 16px kept between the sidebar's sides and everything in it: the search/filter column, the group headers and cards, the Blocks label, the footer. |
| `--wpds-dimension-padding-3xl` | Padding around the stage. |
| `--wpds-dimension-padding-md` | Pulls the header button back by its own padding, so its label lines up with the cards. |
| `--wpds-border-width-focus` | Room around the header for the button's focus ring (twice the focus width). |
| `--wpds-typography-font-family-body`, `-font-size-md`, `--wpds-color-foreground-content-neutral` | The document's base text. |

The only hardcoded values are the sidebar's 350 × 850px box, as requested.

## Notes — where WPDS and DataViews did not cover the design

- **`groupBy.isCollapsible` is not in DataViews.** `src/dataviews/grid/index.jsx`
  is a copy of the published grid layout
  (`packages/dataviews/src/components/dataviews-layouts/grid/index.tsx`) with
  the option added, and `src/dataviews/grid/style.css` holds the three rules it
  needs. `vite.config.js` swaps that module in. Without the option, the copy
  renders groups exactly as the original does.

- **`Collapsible` + `Button` is the right pairing for a section toggle.** The
  alternative the Design System offers, `CollapsibleCard`, draws a card surface
  around each section, which does not suit a flat list in a sidebar. `compact`
  is the size the Button documents for toggle buttons.

- **The preview token in the brief is white, not gray.**
  `--wpds-color-background-surface-neutral-strong` — what DataViews puts behind
  grid media — is `#fff` in `@wordpress/theme` 5. The placeholder previews use
  `--wpds-color-background-surface-neutral-weak` (`#f3f3f3`), the gray surface
  token.

- **The previews are sample content, not components.** Pattern previews are the
  images the WordPress.org pattern directory shows for 33 of its curated
  patterns, and the Media tab's images are ten CC0 photos from the WordPress
  Photo Directory. Both are plain `<img>` elements loaded from those sites;
  nothing is copied into the prototype. The real inserter renders patterns
  live with `BlockPreview`. Every card is as tall as its image: nothing is
  cropped.

- **Preview heights need a hook DataViews does not offer.** The grid gives every
  media box one shared shape, from `--wp-dataviews-media-aspect-ratio`. Setting
  that variable on the sidebar does nothing, because the grid sets it inline on
  its own element (`1/1` unless the view picks a preset ratio). The prototype
  sets it to `auto` on the card instead — one rule in `src/styles/inserter.css`,
  and one of the two places the prototype reaches into DataViews' markup. **A real
  implementation would want something like `layout.aspectRatio: 'auto'`.**

- **The filter row's "Reset" button cannot be hidden in DataViews, so hiding it
  is a second proposal: `<DataViews.Filters showReset={ false } />`.**
  `DataViews.Filters` always ends with "Reset", which clears the search and
  every filter; it takes no option to leave it out, and the chips are not
  exported on their own to compose a row without it. That button earns its
  place on a full DataViews screen, where filters come and go. Here it repeats
  what is already on screen: the only filter is a primary one whose chip has
  its own ✕, and the search field has its own clear button.
  `src/dataviews/filters/index.jsx` is a copy of the published filter row
  (`packages/dataviews/src/components/dataviews-filters/filters.tsx`) with the
  prop added, default `true`, so existing screens are unchanged.

- **`DataViews.Search` has one size.** It passes `size="compact"` to
  `SearchControl` and takes only a `label`. The prototype renders
  `SearchControl` itself, which DataViews' free composition allows since the
  view state belongs to the consumer. What is lost is `DataViews.Search`'s
  debouncing, which a list this short does not need. **A `size` prop on
  `DataViews.Search` would remove the need to step around it.**

- **DataViews' side spacing is fixed at 24px.** The grid, the group headers and
  the empty state each set `padding-2xl` on themselves. To keep 16px from the
  sidebar's sides they are given `padding-lg` in `src/styles/inserter.css` —
  the second place the prototype reaches into DataViews' markup. **A real
  implementation would want DataViews to expose that spacing**, for example as
  one custom property.

- **The footer mirrors the Media tab on Gutenberg trunk** (checked on
  3 December 2026, 8ec4bbee16f): a divider, 16px all round, the range and
  `DataViews.Pagination` on one row, and the tab's button under it. Trunk's
  Patterns tab pages its second panel with an older pager of its own; the
  DataViews one is used for both tabs here, since both are DataViews.

- **The pager is a dummy.** The prototype is about the search and filter flow,
  so every matching item is always listed. The pager is told there are four
  pages of that size; changing page changes the range and the page number, and
  nothing else. Real paging raises a question this prototype does not answer:
  DataViews builds groups from the items of the current page, so a page break
  can split a group in two, and a group with no item on the page is not listed.

- **Two Design System options left unused, on purpose.** `Collapsible.Panel`
  has a `hiddenUntilFound` option that keeps collapsed content in the page so
  the browser's find-in-page can reveal it; and `EmptyState` from `@wordpress/ui`
  is the documented component for a search with no results, where the prototype
  shows DataViews' own default ("No results"). Neither is in the brief, and both
  are worth a decision if the idea moves forward.

- **Grid layout only.** The list layout wraps its groups in a keyboard grid,
  where a header button needs more care; it is unchanged here.

- **Collapsed groups are not remembered.** They live in the grid layout's state,
  not in the view, so they reset on reload.

- **`Tabs.List` is only as wide as its tabs.** Giving it `width: 100%` would
  stretch the tabs instead, so a plain row around it carries the divider across
  the sidebar.

- **Media is the same view without groups.** It leaves `view.groupBy` out, so
  the items are one plain list in one column, and adds a second primary
  filter, "Media type" (Images or Audio).

- **DataViews has no filter that must keep a value.** "Media type" is one or the
  other, never empty, but every primary chip comes with a ✕ that clears it.
  The prototype puts the default back when the filter is cleared, so the ✕
  on "Media type" returns to Images, and does nothing when Images is already
  picked. **A real implementation would want a required filter** — a chip
  without the ✕ — for example `filterBy.isRequired`.

- **DataViews orders the chips, and two don't fit on a row.** Primary filters
  are sorted by label, whatever order the fields are given in. The type filter
  is labelled "Media type" so that it comes before "Source"; as "Type" it came
  after. At 350px the two chips ("Media type is: Images", "Source is: Media
  Library") are wider than the row and wrap onto two lines. **A real
  implementation would want the chips to follow the order of the fields.**

- **Layout-only CSS.** `src/styles/inserter.css` holds the stage, the sidebar
  box, how the tab panels fill it, the footer, and the preview. Apart
  from the two flagged reaches into DataViews, no component is restyled; the
  footer button is only stretched to the footer's width.
