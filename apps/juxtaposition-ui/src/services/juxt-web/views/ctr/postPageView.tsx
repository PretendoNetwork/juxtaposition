import { CtrRoot, CtrPageBody } from '@/services/juxt-web/views/ctr/root';
import { CtrPostView } from '@/services/juxt-web/views/ctr/components/CtrPostView';
import { useUrl } from '@/services/juxt-web/views/common/hooks/useUrl';
import { T } from '@/services/juxt-web/views/common/components/T';
import { CtrPageTitledHeader } from '@/services/juxt-web/views/ctr/components/CtrPageHeader';
import { CtrPageButton, CtrPageButtons } from '@/services/juxt-web/views/ctr/components/CtrPageButtons';
import { useUser } from '@/services/juxt-web/views/common/hooks/useUser';
import type { ReactNode } from 'react';
import type { PostPageViewProps } from '@/services/juxt-web/views/web/postPageView';

export function CtrPostPageView(props: PostPageViewProps): ReactNode {
	const url = useUrl();
	const user = useUser();
	const { post, community } = props;
	const header = url.ctrHeader(community);

	return (
		<CtrRoot title={T.str('global.activity_feed')}>
			<CtrPageBody>
				<CtrPageTitledHeader
					header={header}
					data-toolbar-mode="normal"
				>
					{post.author.miiName}
				</CtrPageTitledHeader>
				<CtrPageButtons>
					{props.canPost
						? (
								<CtrPageButton
									type="left"
									href={`/posts/${post.id}/create`}
								>
									<T k="post.reply_post" />
									{' +'}
								</CtrPageButton>
							)
						: null }
					{post.author.pid === user.pid
						? (
								<CtrPageButton
									type="right"
									data-button-delete-post={post.id}
								>
									<T k="post.delete_post" />
								</CtrPageButton>
							)
						: (
								<CtrPageButton
									type="right"
									href={`/posts/${post.id}/report`}
								>
									<T k="post.report_post" />
								</CtrPageButton>
							)}
				</CtrPageButtons>
				<div className="body-content tab2-content" id="post">
					<div className="post-wrapper parent">
						<CtrPostView post={post} userContent={props.userContent} isMainPost />
					</div>
					{props.replies.map(replyPost => (
						<CtrPostView key={replyPost.id} post={replyPost} userContent={props.userContent} isReply />
					))}
				</div>
			</CtrPageBody>
		</CtrRoot>
	);
}
