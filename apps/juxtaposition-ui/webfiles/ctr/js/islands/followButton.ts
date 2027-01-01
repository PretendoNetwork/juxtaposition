import { POST } from '@/js/xhr';
import { createIsland } from '@common/js/island';

// Follow button control from communityView.tsx and userPageView.tsx

function follow(this: HTMLInputElement): void {
	var id = this.getAttribute('data-follow-button-id')!;
	var url = this.getAttribute('data-follow-button-url')!;

	var count = document.getElementById('followers')!;
	var sprite = this.querySelector('.sprite.sp-yeah')!;

	this.disabled = true;

	if (sprite.classList.toggle('selected')) {
		// @ts-expect-error wrong upstream types
		cave.snd_playSe('SE_OLV_MII_ADD');
	} else {
		// @ts-expect-error wrong upstream types
		cave.snd_playSe('SE_OLV_CANCEL');
	}

	POST(url, `id=${id}`, (data) => {
		var response = JSON.parse(data.responseText);
		if (!response || response.status !== 200) {
			return cave.error_callErrorViewer(155922);
		}
		this.disabled = false;
		count.innerText = response.follower_count;
		if (response.action === 'follow') {
			this.classList.add('selected');
		} else {
			this.classList.remove('selected');
		}
	});
}

export var followButtonIsland = createIsland({
	id: 'follow-button',
	selector: '[data-follow-button-id]',
	onElement: (ctx) => {
		ctx.el.addEventListener('click', follow);
	}
});
