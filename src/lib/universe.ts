import type { Locale } from '../data/skills';
import type { FAMILY_MARKS } from './family-marks';

type Site = { label: string; host: keyof typeof FAMILY_MARKS };

const SITES: readonly Site[] = [
	{ label: 'oharu', host: 'oharu121.com' },
	{ label: 'tech', host: 'tech.oharu121.com' },
	{ label: 'money', host: 'money.oharu121.com' },
	{ label: 'life', host: 'life.oharu121.com' },
	{ label: 'history', host: 'history.oharu121.com' },
	{ label: 'skills', host: 'skills.oharu121.com' },
];

export type UniverseLink = Site & {
	/** The site's home page in the reader's language. */
	href: string;
	current: boolean;
};

export function universeLinks(locale: Locale, currentOrigin: string): UniverseLink[] {
	const path = locale === 'en' ? '/' : `/${locale}/`;
	return SITES.map((site) => {
		const origin = `https://${site.host}`;
		return { ...site, href: `${origin}${path}`, current: origin === currentOrigin };
	});
}
