import { T } from '@/services/juxt-web/views/common/components/T';
import { useUrl } from '@/services/juxt-web/views/common/hooks/useUrl';
import { useUser } from '@/services/juxt-web/views/common/hooks/useUser';
import type { ReactNode } from 'react';

export type NavBarProps = {
	selection: number;
};

export function PortalNavBar(props: NavBarProps): ReactNode {
	const url = useUrl();
	const user = useUser();
	const selectedClasses = (id: number): string =>
		id === props.selection ? 'selected' : '';

	return (
		<menu id="nav-menu" data-navbar>
			{/* Selectable tabs */}
			<li
				id="nav-menu-me"
				data-navbar-tab="me"
				className={selectedClasses(0)}
			>
				<a href="/users/me" data-pjax="#body" data-sound="SE_WAVE_MENU">
					<div className="mii-icon">
						<img
							src={url.cdn(`/mii/${user.pid}/normal_face.png`)}
							alt="User Page"
						/>
					</div>
					<div><T k="global.user_page" /></div>
				</a>
			</li>
			<li
				id="nav-menu-feed"
				data-navbar-tab="feed"
				className={selectedClasses(1)}
			>
				<a href="/feed" data-pjax="#body" data-sound="SE_WAVE_MENU">
					<div className="feed icon"></div>
					<div><T k="global.activity_feed" /></div>
				</a>
			</li>
			<li
				id="nav-menu-community"
				data-navbar-tab="titles"
				className={selectedClasses(2)}
			>
				<a href="/titles" data-pjax="#body" data-sound="SE_WAVE_MENU">
					<div className="community icon"></div>
					<div><T k="global.communities" /></div>
				</a>
			</li>
			<li
				id="nav-menu-friends"
				data-navbar-tab="friends"
				className={selectedClasses(3)}
			>
				<a href="/news/friend_requests" data-pjax="#body" data-sound="SE_WAVE_MENU">
					<div className="friends icon"></div>
					<div><T k="global.friend_requests" /></div>
				</a>
			</li>
			<li
				id="nav-menu-news"
				data-navbar-tab="news"
				className={selectedClasses(4)}
			>
				<a href="/news/my_news" data-pjax="#body" data-sound="SE_WAVE_MENU">
					<div className="news icon"></div>
					<div><T k="global.notifications" /></div>
					<span id="news-badge" className="badge">
						0
					</span>
				</a>
			</li>
			{/* Oneshot buttons */}
			<li id="nav-menu-exit" className="dark last">
				{/* Sound is handled in exit() callback */}
				<a role="button" data-navbar-exit>
					<div className="exit icon"></div>
					<div><T k="global.close" /></div>
				</a>
			</li>
			<li id="nav-menu-back" className="none last">
				{/* Sound is handled in back() callback */}
				<a role="button" data-navbar-back>
					<div className="back icon"></div>
					<div><T k="global.go_back" /></div>
				</a>
			</li>
		</menu>
	);
}
