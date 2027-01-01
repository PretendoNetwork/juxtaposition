import { randomId } from '@/js/util';
import { createIsland } from '@common/js/island';

function prepSearchTerm(term: string): string {
	var removeChars = /\W/g;
	return term.toLowerCase().replace(removeChars, '');
}

function searchChanged(el: HTMLInputElement): void {
	var list = document.querySelector(el.getAttribute('data-community-list-search')!)!;
	var searchTerm = prepSearchTerm(el.value);

	list.querySelectorAll<HTMLElement>('[data-search-term]').forEach((item) => {
		var term = item.getAttribute('data-search-term')!;

		if (term.includes(searchTerm)) {
			item.style.display = '';
		} else {
			item.style.display = 'none';
		}
	});
}
window.searchChanged = searchChanged;

export var searchFormIsland = createIsland({
	id: 'search-form',
	selector: '[data-community-list-search]',
	onElement: (ctx) => {
		// cave_oninput fires when swkbd closes. yay!
		// it runs in the global context with no parameters. Not yay!
		var id = randomId('form_');
		ctx.el.setAttribute('data-search-form', id);
		ctx.el.setAttribute('cave_oninput',
			`searchChanged(document.querySelector('[data-search-form=${id}]'))`
		);
	}
});
