import cx from 'classnames';
import type { ReactNode } from 'react';
import type { HeadlineProps } from '@/services/juxt-web/views/web/components/ui/WebHeadline';

export function PortalHeadline(props: HeadlineProps): ReactNode {
	return (
		<div className={cx('headline', props.colour)}>
			<h2>{props.children}</h2>
		</div>
	);
}
