import headshotUrl from '../assets/headshot.jpg';
import headshotOpossumUrl from '../assets/headshot-opossum.png';
import headshotGlassUrl from '../assets/headshot-glass.png';
import type { ThemeId } from '../lib/theme';
import { profile } from './profile';

export interface SiteData {
	name: string;
	title: string;
	location: string;
	email: string;
	linkedin: string;
	github: string;
	/** Leave unset until the Substack exists; it only appears once this is a valid https URL. */
	substack?: string;
	business: string;
	personal: string;
	resume: { href: string };
	headshot: { src: string; alt: string; width: number; height: number };
	/** Optional per-theme portraits; any theme not listed uses `headshot.src` (same alt text and size). */
	themeHeadshots?: Partial<Record<ThemeId, string>>;
}

/** The URL if it is a well-formed https URL, otherwise undefined. Used for any link that may not be ready. */
export const httpsUrl = (url?: string) => (url && /^https:\/\/[^\s/]\S*$/.test(url) ? url : undefined);

export const site: SiteData = {
	name: profile.name,
	title: profile.title,
	location: profile.location,
	email: profile.email,
	linkedin: profile.linkedin,
	github: profile.github,
	substack: undefined,
	business: profile.business,
	personal: profile.personal,
	resume: { href: profile.resumePath },
	headshot: {
		src: headshotUrl,
		alt: 'portrait of Seamus Robertson',
		width: 400,
		height: 400,
	},
	themeHeadshots: { opossum: headshotOpossumUrl, glass: headshotGlassUrl },
};
