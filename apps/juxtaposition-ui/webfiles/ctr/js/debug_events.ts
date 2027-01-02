/**
 * Polyfill the cave_oninput engine hack using normal input events.
 * Not quite accurate since it fires multiple times but whatever.
 */
export function initOnInputEvent(): void {
	document.addEventListener('input', (ev) => {
		var el = ev.target as HTMLElement;
		var script = el.getAttribute('cave_oninput');
		if (script) {
			(0, eval)(script);
		}
	});
}
