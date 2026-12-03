# Grouped Patterns Inserter

A simpler block inserter built on DataViews: one narrow sidebar where the
Patterns and Media tabs share the same view — a search field, filters that are
always visible, and the items in one column. Patterns are in groups that can be
collapsed; Media is one plain list. It proposes two small additions to
DataViews to make that possible: `groupBy.isCollapsible`, and `showReset` on
the filter row.

**Live demo:** https://prototypes.fvm.house/grouped-patterns-inserter/

## What it explores

- **Collapsible groups.** Each group header is a button reading
  `Headers ⌄` — label, arrow — that hides or shows its items. Collapsed groups
  stay collapsed while you search or switch source.
- **No filter toggle.** The Source filter is a *primary* filter, so its chip is
  always there: clicking it switches source, and its ✕ clears the value (all
  sources) without removing the chip. With that ✕ and the search field's own
  clear button, the filter row's "Reset" button has nothing left to do, so it
  is left out.
- **One group per item.** DataViews puts each item in exactly one group, so
  every pattern has a single main category.
- **The same view in two tabs.** Patterns groups by category. Media has no
  groups: a Media type filter shows images or audio, never both and never neither
  (Images by default), next to its Source filter (Media Library, Openverse).
  Images keep their own proportions. Blocks is a placeholder.
- **The inserter's frame.** A 350px sidebar with the three tabs on top and,
  under Patterns and Media, the footer the Media tab has in Gutenberg today: a
  pager, then one large button that leads out of the sidebar ("Explore all
  patterns", "Open Media Library"). **The pager is a dummy** — the idea is the
  search and filter flow, so every match is always listed and changing page
  only changes the numbers.

The content is sample content: 33 patterns from the WordPress.org pattern
directory (wordpress.org/patterns) and ten photos from the WordPress Photo
Directory (wordpress.org/photos), loaded from those sites. Audio clips are
gray placeholders. Clicking a card does nothing.

## How it was made

A standalone Vite + React app built from the WordPress Design System — no custom
UI components. See [WPDS-COMPONENTS.md](WPDS-COMPONENTS.md) for the full map.

- **`@wordpress/dataviews`** — each tab's content: the filter chip, the grouped
  grid and its cards, and the pager.
- **`@wordpress/components`** — `SearchControl` for the search field, at its
  default 40px size, and `Button` for the footer.
- **`@wordpress/ui`** — `Tabs` for the inserter's three tabs; `Collapsible`,
  `Button` and `Text` for the group headers; `Stack` for spacing.
- **`@wordpress/icons`** — the header arrows.
- **`@wordpress/theme`** — the `--wpds-*` design tokens.

Neither proposal exists in DataViews yet. Each lives in a copy of the one
package module it changes, which `vite.config.js` swaps in for the original:
[`src/dataviews/grid/`](src/dataviews/grid/index.jsx) adds
`groupBy.isCollapsible` to the grid layout, and
[`src/dataviews/filters/`](src/dataviews/filters/index.jsx) adds `showReset` to
`DataViews.Filters`. Every other part of DataViews is the published package,
untouched.

Run locally with `npm install && npm run dev`.
