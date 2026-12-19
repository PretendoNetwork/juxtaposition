import moment from 'moment';
import { PortalPageBody, PortalRoot } from '@/services/juxt-web/views/portal/root';
import { PortalNavBar } from '@/services/juxt-web/views/portal/components/PortalNavBar';
import { useUser } from '@/services/juxt-web/views/common/hooks/useUser';
import { T } from '@/services/juxt-web/views/common/components/T';
import { PortalUIIcon } from '@/services/juxt-web/views/portal/components/ui/PortalUIIcon';
import { PortalNavTab, PortalNavTabs, PortalNavTabsRow } from '@/services/juxt-web/views/portal/components/ui/PortalNavTabs';
import { PortalSystemPostView } from '@/services/juxt-web/views/portal/components/PortalSystemPostView';
import { PortalCommunityHeader } from '@/services/juxt-web/views/portal/components/ui/PortalCommunityHeader';
import { PortalMiiIcon } from '@/services/juxt-web/views/portal/components/ui/PortalMiiIcon';
import { PortalIcon } from '@/services/juxt-web/views/portal/components/ui/PortalIcon';
import type { ReactNode } from 'react';
import type { UserMissingPageViewProps, UserPageViewProps } from '@/services/juxt-web/views/web/userPageView';
import type { UserProfile } from '@/api/generated';

export function PortalUserMissingPage(props: UserMissingPageViewProps): ReactNode {
	let title = T.str('user_page.not_found');
	if (props.isBanned) {
		title = T.str('user_page.banned');
	} else if (props.isDeleted) {
		title = T.str('user_page.deleted');
	}

	return (
		<PortalRoot title={T.str('user_page.not_found')}>
			<PortalNavBar selection={-1} />
			<PortalPageBody>
				<div className="body-content tab2-content" id="community-post-list">
					<PortalCommunityHeader
						icon={<PortalIcon type="icon" src="/assets/portal/images/bandwidthlost-96.png" />}
						title={title}
						bannerUrl="/assets/portal/images/banner.png"

						canFollow={false}
						followEndpoint=""
						followId=""
						isUserFollowing={false}
					/>
				</div>
			</PortalPageBody>
		</PortalRoot>
	);
}

export function PortalUserTier(props: { profile: UserProfile }): ReactNode {
	const flags = props.profile.flags;
	const parts: ReactNode[] = [];

	if (flags.includes('support:mario')) {
		parts.push(
			<>
				<span>|</span>
				<PortalUIIcon name="star-badge" className="inline-icon supporter-star mario" />
			</>
		);
	}
	if (flags.includes('support:super')) {
		parts.push(
			<>
				<span>|</span>
				<PortalUIIcon name="star-badge" className="inline-icon supporter-star super" />
			</>
		);
	}
	if (flags.includes('support:mega')) {
		parts.push(
			<>
				<span>|</span>
				<PortalUIIcon name="star-badge" className="inline-icon supporter-star mega" />
			</>
		);
	}

	if (flags.includes('al:dev')) {
		parts.push(
			<>
				<span>|</span>
				<PortalUIIcon name="dev-badge" className="inline-icon supporter-star dev" />
			</>
		);
	}
	if (flags.includes('al:mod')) {
		parts.push(
			<>
				<span>|</span>
				<PortalUIIcon name="mod-badge" className="inline-icon supporter-star mod" />
			</>
		);
	}
	if (flags.includes('al:tester')) {
		parts.push(
			<>
				<span>|</span>
				<PortalUIIcon name="tester-badge" className="inline-icon supporter-star tester" />
			</>
		);
	}

	return parts;
}

export function PortalUserPageView(props: UserPageViewProps): ReactNode {
	const user = useUser();
	const profile = props.profile;
	const pnidName = profile.miiName;
	const isSelf = user.pid === profile.pid;

	const isRequesterFollowingUser = props.requestUserContent?.followed_users.includes(profile.pid) ?? false;

	return (
		<PortalRoot title={pnidName}>
			<PortalNavBar selection={-1} />
			<PortalPageBody>
				<header id="header">
					{isSelf ? <a id="header-communities-button" className="user-page" href="/users/me/settings" data-pjax="#body">Settings</a> : null}
				</header>

				<div className="body-content tab2-content" id="community-post-list">
					<PortalCommunityHeader
						icon={<PortalMiiIcon type="icon" pid={profile.pid} />}
						title={pnidName}
						bannerUrl="/assets/portal/images/banner.png"
						canFollow={!isSelf}
						followEndpoint="/users/follow"
						followId={`${profile.pid}`}
						isUserFollowing={isRequesterFollowingUser}
					>
						<span>
							@
							{profile.username}
						</span>
						<span>|</span>
						<PortalUIIcon name="posts" className="inline-icon" />
						<span>{profile.posts}</span>

						<span>|</span>
						<PortalUIIcon name="followers" className="inline-icon" />
						<span id="followers">{profile.followers}</span>

						{profile.profileInfo.country
							? (
									<>
										<span>|</span>
										<PortalUIIcon name="country" className="inline-icon" />
										<span>{profile.profileInfo.country}</span>
									</>
								)
							: null}
						{profile.profileInfo.birthday
							? (
									<>
										<span>|</span>
										<PortalUIIcon name="birthday" className="inline-icon" />
										<span>{moment(profile.profileInfo.birthday).format('MMM Do')}</span>
									</>
								)
							: null}
						{profile.profileInfo.gameSkill
							? (
									<>
										<span>|</span>
										<PortalUIIcon name="skill" className="inline-icon" />
										<span>{profile.profileInfo.gameSkill === 0
											? (
													<><T k="setup.experience_text.beginner" /></>
												)
											: profile.profileInfo.gameSkill === 1
												? (
														<><T k="setup.experience_text.intermediate" /></>
													)
												: profile.profileInfo.gameSkill === 2
													? (
															<><T k="setup.experience_text.expert" /></>
														)
													: <><T k="user_page.game_experience_unknown" /></>}
										</span>
									</>
								)
							: null}
						<PortalUserTier profile={profile} />
					</PortalCommunityHeader>

					<div className="post-list notices">
						{profile.profileInfo.comment && props.isFirstPage && props.selectedTab === 0
							? <PortalSystemPostView type="profile-comment" author={profile}>{profile.profileInfo.comment}</PortalSystemPostView>
							: null}
					</div>
					<PortalNavTabs target=".tab-body">
						<PortalNavTabsRow>
							<PortalNavTab href={props.baseLink} selected={props.selectedTab === 0}>
								<T k="user_page.posts" />
							</PortalNavTab>
							<PortalNavTab href={props.baseLink + 'friends'} selected={props.selectedTab === 1}>
								<T k="user_page.friends" />
							</PortalNavTab>
							<PortalNavTab href={props.baseLink + 'following'} selected={props.selectedTab === 2}>
								<T k="user_page.following" />
							</PortalNavTab>
							<PortalNavTab href={props.baseLink + 'followers'} selected={props.selectedTab === 3}>
								<T k="user_page.followers" />
							</PortalNavTab>
							<PortalNavTab href={props.baseLink + 'yeahs'} selected={props.selectedTab === 4}>
								<T k="global.yeahs" />
							</PortalNavTab>
						</PortalNavTabsRow>
					</PortalNavTabs>
					<div className="tab-body post-list">
						{props.children}
					</div>
				</div>
			</PortalPageBody>
		</PortalRoot>
	);
}
