/*
 * Sample media for the Media tab — no real media library, no Openverse.
 *
 * Images are ten photos from the WordPress Photo Directory
 * (wordpress.org/photos), all CC0, each at
 * wordpress.org/photos/photo/<photo>/. The directory gives photos no title,
 * so the short titles here are written for the prototype. Nothing is copied
 * into the prototype: each image is loaded from the directory's own server,
 * in its 768px-wide size, and `height` is the height of that file. Audio
 * clips are placeholders.
 */
const PHOTOS_URL = 'https://pd.w.org/2026/12/';
const PHOTO_WIDTH = 768;

const IMAGES = [
	{
		title: 'Echeveria succulent',
		photo: '8966b114c2',
		file: '8966b114c2ae29020.28859371-768x1024.jpeg',
		height: 1024,
	},
	{
		title: 'Red wine at twilight',
		photo: '8616b11103',
		file: '8616b111033150759.24554493-768x1024.jpg',
		height: 1024,
	},
	{
		title: 'Holstein cow',
		photo: '2706b1113e',
		file: '2706b1113e08b4ba8.21210692-768x1024.jpg',
		height: 1024,
	},
	{
		title: 'Stray cat',
		photo: '5216b11121',
		file: '5216b111216d86469.68046219-768x1024.jpg',
		height: 1024,
	},
	{
		title: 'Poolside',
		photo: '6436b11157',
		file: '6436b111577d674b6.32695497-768x576.jpg',
		height: 576,
	},
	{
		title: 'Autumn leaves',
		photo: '26b111accc',
		file: '26b111accc11035.88404192-768x576.jpg',
		height: 576,
	},
	{
		title: 'Rice field',
		photo: '8276b1114c',
		file: '8276b1114cc796e53.73299274-768x576.jpg',
		height: 576,
	},
	{
		title: 'Autumn pond',
		photo: '7126b11189',
		file: '7126b111892e3e0d6.72661938-768x576.jpg',
		height: 576,
	},
	{
		title: 'Sunflowers',
		photo: '3286b11070',
		file: '3286b11070e25d5f3.25131711-768x1024.jpg',
		height: 1024,
	},
	{
		title: 'Mountain sunset',
		photo: '1816b10ed2',
		file: '1816b10ed2e324bd1.80283031-768x576.jpg',
		height: 576,
	},
];

const AUDIO = [
	'Acoustic riff',
	'Lo-fi beat',
	'Rain ambience',
	'Synth swell',
	'Podcast intro',
	'Field recording',
];

// Sources alternate within each type, so both types have items under both
// sources.
const SOURCES = [ 'library', 'openverse' ];

export const media = [
	...IMAGES.map( ( { title, file, height }, index ) => ( {
		id: `image-${ index + 1 }`,
		title,
		type: 'image',
		source: SOURCES[ index % SOURCES.length ],
		previewUrl: PHOTOS_URL + file,
		// The photo's own shape: an image is shown whole, never cropped.
		previewRatio: `${ PHOTO_WIDTH } / ${ height }`,
	} ) ),
	...AUDIO.map( ( title, index ) => ( {
		id: `audio-${ index + 1 }`,
		title,
		type: 'audio',
		source: SOURCES[ index % SOURCES.length ],
		// Nothing to show for a sound: a short gray strip.
		previewRatio: '3 / 1',
	} ) ),
];

export const mediaFilters = [
	{
		// One type at a time, never none: the two don't mix in one list.
		// DataViews orders filter chips by label, so the label is what puts
		// this one before "Source".
		id: 'type',
		label: 'Media type',
		options: [
			{ value: 'image', label: 'Images' },
			{ value: 'audio', label: 'Audio' },
		],
		defaultValue: 'image',
		isRequired: true,
	},
	{
		id: 'source',
		label: 'Source',
		options: [
			{ value: 'library', label: 'Media Library' },
			{ value: 'openverse', label: 'Openverse' },
		],
		defaultValue: 'library',
	},
];
