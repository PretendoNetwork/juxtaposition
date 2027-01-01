import cx from 'classnames';
import type { ReactNode } from 'react';

export type PortalCommunityHeaderProps = {
	title: string;
	bannerUrl: string;
	icon: ReactNode;
	canFollow: boolean;
	isUserFollowing: boolean;
	followEndpoint: string;
	followId: string;

	children?: ReactNode | ReactNode[];
};

export function PortalCommunityHeader(props: PortalCommunityHeaderProps): ReactNode {
	return (
		<div className="community-header">
			<img src={props.bannerUrl} className="banner" />

			<div className="info">
				{props.icon}
				<div className="info-text">
					<div className="title">{props.title}</div>
					<div className="stats">
						{props.children}
					</div>
				</div>
				{props.canFollow
					? (
							<a
								href="#"
								className={cx('favorite-button button', {
									checked: props.isUserFollowing
								})}
								evt-click="follow(this)"
								data-sound="SE_WAVE_CHECKBOX_UNCHECK"
								data-url={props.followEndpoint}
								data-community-id={props.followId}
							/>
						)
					: null}
			</div>
		</div>
	);
}
