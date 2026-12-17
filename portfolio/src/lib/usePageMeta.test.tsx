import { render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { profile } from '../data/profile';
import { clip, usePageMeta } from './usePageMeta';

function Page(props: Parameters<typeof usePageMeta>[0]) {
	usePageMeta(props);
	return null;
}

const content = (selector: string) => document.head.querySelector(selector)?.getAttribute('content');

afterEach(() => {
	document.head.innerHTML = '';
	document.title = '';
});

describe('usePageMeta', () => {
	it('sets the title, description, canonical URL and Open Graph tags', () => {
		render(<Page title="Bio | Me" description="About me" path="/bio" />);

		expect(document.title).toBe('Bio | Me');
		expect(content('meta[name="description"]')).toBe('About me');
		expect(content('meta[property="og:title"]')).toBe('Bio | Me');
		expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', `${profile.siteUrl}/bio`);
	});

	it('edits tags that already exist instead of adding duplicates', () => {
		document.head.innerHTML = '<meta name="description" content="static">';
		render(<Page title="T" description="new" path="/" />);

		expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
		expect(content('meta[name="description"]')).toBe('new');
	});

	it('drops the canonical URL on a page that does not declare one', () => {
		const { rerender } = render(<Page title="A" description="a" path="/x" />);
		rerender(<Page title="404" description="gone" />);

		expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
	});

	it('clips long descriptions to a search-friendly length', () => {
		expect(clip('x'.repeat(300))).toHaveLength(160);
		expect(clip('short')).toBe('short');
	});
});
