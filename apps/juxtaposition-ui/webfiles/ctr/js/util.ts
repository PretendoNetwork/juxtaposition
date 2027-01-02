/**
 * Generates a random ID.
 * @param prefix Optional prefix to apply to the ID.
 * @returns String.
 */
export function randomId(prefix?: string): string {
	return Math.random().toString(36).replace('0.', prefix || '');
}
