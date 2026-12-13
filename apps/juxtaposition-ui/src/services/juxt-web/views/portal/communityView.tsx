import { PortalPageBody, PortalRoot } from '@/services/juxt-web/views/portal/root';
import { PortalNavBar } from '@/services/juxt-web/views/portal/components/PortalNavBar';
import { PortalPostListClosedView } from '@/services/juxt-web/views/portal/postList';
import { T } from '@/services/juxt-web/views/common/components/T';
import { PortalNavTab, PortalNavTabs, PortalNavTabsRow } from '@/services/juxt-web/views/portal/components/ui/PortalNavTabs';
import { PortalSystemPostView } from '@/services/juxt-web/views/portal/components/PortalSystemPostView';
import { PortalCommunityHeader } from '@/services/juxt-web/views/portal/components/ui/PortalCommunityHeader';
import { PortalCommunityIcon } from '@/services/juxt-web/views/portal/components/ui/PortalCommunityIcon';
import { PortalUIIcon } from '@/services/juxt-web/views/portal/components/ui/PortalUIIcon';
import { useUrl } from '@/services/juxt-web/views/common/hooks/useUrl';
import type { ReactNode } from 'react';
import type { CommunityViewProps } from '@/services/juxt-web/views/web/communityView';

export function PortalCommunityView(props: CommunityViewProps): ReactNode {
	const url = useUrl();
	const community = props.community;
	const bannerUrl = url.cdn(community.wupHeaderImagePath);

	return (
		<PortalRoot title={community.name}>
			<PortalNavBar selection={2} />
			<PortalPageBody>
				<header id="header">
					{props.canPost
						? (
								<a
									id="header-post-button"
									className="header-button"
									href={`/titles/${community.olive_community_id}/create`}
									data-pjax="#body"
								>
									<T k="new_post.new_post_short" />
								</a>
							)
						: null}
					{props.hasSubCommunities
						? (
								<a id="header-communities-button" href="related" data-pjax="#body">
									<T k="community.related" />
								</a>
							)
						: null}
				</header>
				<div className="body-content tab2-content" id="community-post-list">
					<PortalCommunityHeader
						icon={<PortalCommunityIcon community={community} size="128" />}
						title={community.name}
						bannerUrl={bannerUrl}
						canFollow={community.permissions.open}
						followEndpoint="/titles/follow"
						followId={community.olive_community_id}
						isUserFollowing={props.isUserFollowing}
					>
						<PortalUIIcon name="posts" className="inline-icon" />
						<span>
							{props.totalPosts}
						</span>

						<span>|</span>

						<PortalUIIcon name="followers" className="inline-icon" />
						<span id="followers">
							{community.followerCount}
						</span>
					</PortalCommunityHeader>

					<div className="post-list notices">
						{community.description && props.isFirstPage
							? <PortalSystemPostView type="community-comment">{community.description}</PortalSystemPostView>
							: null}
						{!community.permissions.open ? <PortalPostListClosedView /> : null}
					</div>
					<PortalNavTabs target=".tab-body">
						<PortalNavTabsRow>
							<PortalNavTab href={`/titles/${community.olive_community_id}/new`} selected={props.feedType === 0}>
								<T k="community.recent" />
							</PortalNavTab>
							<PortalNavTab href={`/titles/${community.olive_community_id}/hot`} selected={props.feedType === 1}>
								<T k="community.popular" />
							</PortalNavTab>
						</PortalNavTabsRow>
					</PortalNavTabs>
					<div id="new-post-button-container" className="none">
						<a href="#" className="button" data-offset="10">
							<T k="global.more_posts" />
						</a>
						<div id="new-post"></div>
					</div>
					<div className="tab-body post-list">
						{props.children}
					</div>
				</div>
			</PortalPageBody>
		</PortalRoot>
	);
}
