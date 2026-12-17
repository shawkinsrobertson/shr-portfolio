import { useEffect } from 'react';
import { profile } from '../data/profile';

interface PageMeta {
	title: string;
	description: string;
	/** Path such as `/bio`. Omit it on pages that should not declare a canonical URL (the 404 page). */
	path?: string;
}

const MAX_DESCRIPTION = 160;
export const clip = (text: string) =>
	text.length <= MAX_DESCRIPTION ? text : `${text.slice(0, MAX_DESCRIPTION - 1).trimEnd()}…`;

// Edits the tags that index.html already carries instead of rendering <title>/<meta> from React, which would
// add a second <title> next to the static one.
function upsert(selector: string, create: () => HTMLElement, set: (el: HTMLElement) => void) {
	let el = document.head.querySelector<HTMLElement>(selector);
	if (!el) {
		el = create();
		document.head.appendChild(el);
	}
	set(el);
}

const meta = (attr: 'name' | 'property', key: string, content: string) =>
	upsert(
		`meta[${attr}="${key}"]`,
		() => {
			const el = document.createElement('meta');
			el.setAttribute(attr, key);
			return el;
		},
		(el) => el.setAttribute('content', content),
	);

/** Sets the document title, description, canonical URL, and Open Graph tags for the current page. */
export function usePageMeta({ title, description, path }: PageMeta) {
	useEffect(() => {
		const summary = clip(description);
		document.title = title;
		meta('name', 'description', summary);
		meta('property', 'og:title', title);
		meta('property', 'og:description', summary);
		if (path === undefined) {
			document.head.querySelector('link[rel="canonical"]')?.remove();
			document.head.querySelector('meta[property="og:url"]')?.remove();
			return;
		}
		const url = `${profile.siteUrl}${path}`;
		meta('property', 'og:url', url);
		upsert(
			'link[rel="canonical"]',
			() => {
				const el = document.createElement('link');
				el.setAttribute('rel', 'canonical');
				return el;
			},
			(el) => el.setAttribute('href', url),
		);
	}, [title, description, path]);
}
