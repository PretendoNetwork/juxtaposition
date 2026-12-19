import { GET } from '@/js/xhr';
import { pjaxSetUrl, pjaxRefresh, pjaxCanGoBack } from '@/js/pjax';
import { initPosts } from '@/js/juxt';
import { islands } from '@/js/islands';

function navTabsClick(this: HTMLElement, ev: Event): void {
	/* Note: because we use ev.target here, the nav-tab can not have any HTML elements inside it.
	 * Only text. */
	var clicked = ev.target as HTMLElement;
	if (!clicked.hasAttribute('data-nav-tab')) {
		// Clicked the edge or something
		return;
	}

	ev.preventDefault();
	cave.transition_begin();

	var tabs = this.querySelectorAll('[data-nav-tab]');
	tabs.forEach(t => t.classList.remove('selected'));
	clicked.classList.add('selected');

	var targetSelector = this.getAttribute('data-nav-tabs')!;
	var target = document.querySelector(targetSelector) as HTMLElement;
	var href = clicked.getAttribute('href')!;

	GET(href + '?pjax=true', (xhr) => {
		if (xhr.status !== 200) {
			// Do nothing
			cave.transition_end();
			return;
		}

		target.innerHTML = xhr.responseText;
		pjaxSetUrl(href, true);
		initPosts();
		islands.loadPartial(target);
		pjaxRefresh();
		cave.transition_end();
		if (pjaxCanGoBack()) {
			cave.toolbar_setButtonType(1);
		} else {
			cave.toolbar_setButtonType(0);
		}
	});
}

export function initNavTabs(): void {
	document.querySelectorAll('[data-nav-tabs]').forEach((component) => {
		component.addEventListener('click', navTabsClick);
	});
}
