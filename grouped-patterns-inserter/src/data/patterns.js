/*
 * Sample patterns from the WordPress.org pattern directory
 * (wordpress.org/patterns): 33 of the patterns curated by WordPress.org,
 * each at wordpress.org/patterns/pattern/<slug>/.
 *
 * - `title` and `slug` are the directory's own.
 * - `viewport` is the width the directory previews the pattern at.
 * - `height` is the height of the directory's preview image, which is 800px
 *   wide. It gives every card its shape before the image has loaded.
 *
 * Nothing is copied into the prototype: the previews are loaded from the
 * directory's own screenshot service, at the address the directory uses.
 *
 * One main category per pattern.
 *
 * DataViews' `groupBy` puts each item in exactly one group, read from a single
 * field value — so a pattern listed under several categories (an array value)
 * would end up in a group of its own rather than appearing in each. The
 * directory lists most of these patterns under two or three categories; this
 * prototype gives each one main category. The real inserter would need
 * either a "main category" per pattern, or one copy of the pattern per
 * category (and those copies would need unique IDs).
 */
const PATTERNS_BY_CATEGORY = {
	Headers: [
		{
			title: 'Header inside full-width background image',
			slug: 'header-inside-full-width-background-image',
			viewport: 800,
			height: 472,
		},
		{
			title: 'Simple header with dark background',
			slug: 'simple-header-with-dark-background',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Text-only header with tagline',
			slug: 'text-only-header-with-tagline',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Simple header with tagline',
			slug: 'simple-header-with-tagline',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Fullwidth site title and menu button',
			slug: 'site-title-and-menu-button',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Fullwidth header with hero image',
			slug: 'header-with-hero-image',
			viewport: 800,
			height: 504,
		},
		{
			title: 'Simple header',
			slug: 'simple-header',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Centered header with logo',
			slug: 'centered-header-with-logo',
			viewport: 800,
			height: 320,
		},
	],
	Banners: [
		{
			title: 'Intro area with heading and image',
			slug: 'intro-area-with-heading-and-image',
			viewport: 1200,
			height: 615,
		},
		{
			title: 'Fullwidth Dark Banner with Heading Top Left',
			slug: 'fullwidth-dark-banner-with-heading-top-left',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Fullscreen image with right content area',
			slug: 'fullscreen-image-with-right-content-area',
			viewport: 1200,
			height: 953,
		},
		{
			title: 'Cover Image with Bold Heading and Button, Left',
			slug: 'cover-image-with-bold-heading-and-button-left',
			viewport: 1200,
			height: 462,
		},
		{
			title: 'Cover Image with Bold Heading and Button',
			slug: 'cover-image-with-bold-heading-and-button',
			viewport: 1200,
			height: 596,
		},
	],
	'Call to action': [
		{
			title: 'Fullwidth, vertically aligned headline on right with description on left',
			slug: 'fullwidth-vertically-aligned-headline-on-right-with-description-on-left',
			viewport: 800,
			height: 782,
		},
		{
			title: 'Heading, Paragraph, Button with Two Images',
			slug: 'heading-paragraph-button-with-two-images',
			viewport: 1200,
			height: 955,
		},
		{
			title: 'Bold sale banner with geometric background',
			slug: 'bold-sale-banner-with-geometric-background',
			viewport: 800,
			height: 420,
		},
	],
	Text: [
		{
			title: 'Centered image with two-tone background color',
			slug: 'centered-image-with-two-tone-background-color',
			viewport: 800,
			height: 968,
		},
		{
			title: 'Fullwidth cover with repeating gradient text',
			slug: 'fullwidth-cover-with-repeating-gradient-text',
			viewport: 800,
			height: 581,
		},
		{
			title: 'Offset bold paragraph text with varying opacity',
			slug: 'offset-bold-paragraph-text-with-varying-opacity',
			viewport: 1200,
			height: 590,
		},
		{
			title: 'Offset text with a brutalist design vibe',
			slug: 'offset-text-with-a-brutalist-design-vibe',
			viewport: 1200,
			height: 414,
		},
		{
			title: 'Two columns of text with offset heading',
			slug: 'two-columns-of-text-with-offset-heading',
			viewport: 1200,
			height: 335,
		},
		{
			title: 'Two columns of text and title',
			slug: 'two-columns-of-text',
			viewport: 1200,
			height: 410,
		},
	],
	Gallery: [
		{
			title: 'Fullscreen cover image gallery',
			slug: 'fullscreen-cover-image-gallery',
			viewport: 800,
			height: 592,
		},
		{
			title: 'Three columns with offset images',
			slug: 'three-columns-with-offset-images',
			viewport: 1200,
			height: 749,
		},
		{
			title: 'Three columns with images and text',
			slug: 'three-columns-with-images-and-text',
			viewport: 1200,
			height: 856,
		},
		{
			title: 'Two images side by side',
			slug: 'two-images-side-by-side',
			viewport: 800,
			height: 356,
		},
	],
	Footers: [
		{
			title: 'Centered footer with social links',
			slug: 'centered-footer-with-social-links',
			viewport: 800,
			height: 403,
		},
		{
			title: 'Footer with search, site title, and credit line',
			slug: 'footer-with-search-site-title-and-credit-line',
			viewport: 800,
			height: 382,
		},
		{
			title: 'Footer with site title and credit line',
			slug: 'footer-with-site-title-and-credit-line',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Footer with navigation and credit line',
			slug: 'footer-with-navigation-and-credit-line',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Fullwidth footer with background color and three columns',
			slug: 'footer-with-background-color-and-three-columns',
			viewport: 800,
			height: 457,
		},
		{
			title: 'Fullwidth footer with navigation, credit, and social',
			slug: 'footer-with-credit-line-and-navigation',
			viewport: 800,
			height: 320,
		},
		{
			title: 'Left-aligned footer',
			slug: 'left-aligned-footer',
			viewport: 800,
			height: 354,
		},
	],
};

// Sources cycle within each category, so every category has at least one
// "Site patterns" item and the default view shows all six groups.
const SOURCES = [ 'site', 'theme', 'directory', 'user' ];

const PREVIEW_WIDTH = 800;

// The preview image the directory itself shows for a pattern.
function getPreviewUrl( { slug, viewport } ) {
	const page = `https://wordpress.org/patterns/pattern/${ slug }/?view=1&v=20240223`;
	return (
		'https://s0.wp.com/mshots/v1/' +
		encodeURIComponent( page ) +
		`?scale=2&w=${ PREVIEW_WIDTH }&vpw=${ viewport }&vph=300&screen_height=3600`
	);
}

let nextId = 1;

export const patterns = Object.entries( PATTERNS_BY_CATEGORY ).flatMap(
	( [ category, items ] ) =>
		items.map( ( pattern, index ) => ( {
			id: nextId++,
			title: pattern.title,
			category,
			source: SOURCES[ index % SOURCES.length ],
			previewUrl: getPreviewUrl( pattern ),
			previewRatio: `${ PREVIEW_WIDTH } / ${ pattern.height }`,
		} ) )
);

// Groups are listed alphabetically (no `order`).
export const patternGroup = { id: 'category', label: 'Category' };

export const patternFilters = [
	{
		id: 'source',
		label: 'Source',
		options: [
			{ value: 'site', label: 'Site patterns' },
			{ value: 'user', label: 'My patterns' },
			{ value: 'theme', label: 'Theme & Plugins' },
			{ value: 'directory', label: 'Pattern Directory' },
		],
		defaultValue: 'site',
	},
];
