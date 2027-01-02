import { empathyPostById } from '@/js/api';
import { createIsland } from '@common/js/island';

// Post partial from CtrPostView.tsx

function inc(base: string, val: number): string {
	return (Number(base) + val).toString();
}

function yeahPost(this: HTMLInputElement, _e: Event): void {
	var sprite = this.querySelector('.sprite.sp-heart')!;
	var id = this.getAttribute('data-button-yeah-post')!;
	var count = document.getElementById('count-' + id)!;
	this.disabled = true;

	if (sprite.classList.toggle('selected')) {
		count.innerText = inc(count.innerText, 1);
		// @ts-expect-error incorrect upstream types for SE label
		cave.snd_playSe('SE_OLV_MII_ADD');
	} else {
		count.innerText = inc(count.innerText, -1);
		// @ts-expect-error incorrect upstream types for SE label
		cave.snd_playSe('SE_OLV_CANCEL');
	}

	empathyPostById(id, (post) => {
		if (post.status !== 200) {
			// Apparently there was an actual error code for not being able to yeah a post, who knew!
			// TODO: Find more of these
			return cave.error_callErrorViewer(155927);
		}
		this.disabled = false;
		if (count) {
			count.innerText = post.count.toString();
		}
	});
}

export var yeahIsland = createIsland({
	id: 'yeah-button',
	selector: '[data-button-yeah-post]',
	onElement: (ctx) => {
		ctx.el.addEventListener('click', yeahPost);
	}
});

function unspoilerPost(this: HTMLButtonElement, _e: Event): void {
	var spoilerWrapper = document.getElementById('spoiler-' + this.getAttribute('data-post-id'))!;
	var postEl = document.getElementById('post-' + this.getAttribute('data-post-id'))!;

	postEl.classList.remove('spoiler');
	spoilerWrapper.outerHTML = '';
	// @ts-expect-error incorrect upstream types
	cave.snd_playSe('SE_OLV_OK');
}

export var spoilerIsland = createIsland({
	id: 'spoiler-button',
	selector: '[data-post-id]', // todo sucks
	onElement: (ctx) => {
		ctx.el.addEventListener('click', unspoilerPost);
	}
});
