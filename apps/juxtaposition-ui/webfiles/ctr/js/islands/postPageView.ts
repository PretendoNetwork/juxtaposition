import { deletePostById } from '@/js/api';
import { createIsland } from '@common/js/island';

// Single post page layout from postPageView.tsx

function deletePost(this: HTMLElement, _e: Event): void {
	var id = this.getAttribute('data-button-delete-post');
	if (!id) {
		return;
	}

	var confirm = cave.dialog_twoButton(
		'Delete Post',
		'Are you sure you want to delete your post? This cannot be undone.',
		'No',
		'Yes'
	);
	if (!confirm) {
		return;
	}

	deletePostById(id, null, function (response) {
		if (response.status !== 200) {
			return cave.error_callFreeErrorViewer(
				5980030,
				`Post was not able to be deleted. Please try again later. (${response.status})`
			);
		}

		alert('Post has been deleted.');
		window.location.href = response.nextUrl;
	});
}

export var deletePostIsland = createIsland({
	id: 'delete-post-button',
	selector: '[data-button-delete-post]',
	onElement: (ctx) => {
		ctx.el.addEventListener('click', deletePost);
	}
});
