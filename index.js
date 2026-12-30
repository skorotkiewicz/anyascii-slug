import anyAscii from 'any-ascii';

/**
 * Transliterate a string to ASCII with any-ascii, then turn it into a slug.
 *
 * @param {string} string
 * @returns {string}
 */
export default function slugify(string) {
	return anyAscii(string)
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}
