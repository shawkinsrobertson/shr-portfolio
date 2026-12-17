import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { profile } from '../data/profile';
import {
	leftoverJsx,
	llmsTxt,
	mdxToMarkdown,
	noscriptHtml,
	personJsonLd,
	projectMarkdown,
	sitemapXml,
} from './discovery';
import type { Project } from './project-model';

const project: Project = {
	slug: 'demo',
	title: 'Demo',
	tagline: 'A demo',
	description: 'Shows the output.',
	agentic: true,
	stack: ['React', 'TypeScript'],
	role: 'Design',
	platform: 'Web',
	order: 1,
	draft: false,
	links: { repo: 'https://github.com/example/demo' },
	image: { file: 'a.png', alt: 'a', width: 1, height: 1 },
	thumbnail: { file: 'b.png', alt: 'b', width: 1, height: 1 },
};

describe('mdxToMarkdown', () => {
	it('unwraps Decision blocks, turns Callouts into quotes, and drops comments and imports', () => {
		const out = mdxToMarkdown(
			[
				'import x from "y"',
				'{/* TODO: later */}',
				'### What I Did',
				'<Decision>',
				'#### A choice',
				'Because.',
				'<Callout type="tradeoff">',
				'',
				'It costs something',
				'across two lines.',
				'',
				'</Callout>',
				'</Decision>',
			].join('\n'),
		);

		expect(out).toBe('### What I Did\n\n#### A choice\nBecause.\n> **Tradeoff:** It costs something across two lines.');
		expect(leftoverJsx(out)).toEqual([]);
	});

	it('reports JSX it does not know how to convert', () => {
		expect(leftoverJsx(mdxToMarkdown('<Gallery items={3} />\ntext'))).toEqual([]);
		expect(leftoverJsx('keep <Inline>this</Inline> text')).toEqual(['<Inline', '</Inline']);
	});
});

describe('discovery files', () => {
	it('writes a project Markdown copy with facts, links, and the body', () => {
		const md = projectMarkdown(project, '### Body', profile);

		expect(md).toContain('# Demo');
		expect(md).toContain('- Stack: React, TypeScript');
		expect(md).toContain('- Build: AI-assisted');
		expect(md).toContain('- Repository: https://github.com/example/demo');
		expect(md).toContain(`${profile.siteUrl}/projects/demo`);
		expect(md.endsWith('### Body\n')).toBe(true);
	});

	it('lists every project and the no-training request in llms.txt', () => {
		const txt = llmsTxt(profile, [project]);

		expect(txt.startsWith(`# ${profile.name}\n`)).toBe(true);
		expect(txt).toContain(`[Demo](${profile.siteUrl}/projects/demo.md)`);
		expect(txt).toMatch(/do not use this site.s content to train AI models/);
		expect(txt).not.toContain(profile.email);
	});

	it('lists the home page, bio, and each project in the sitemap', () => {
		const xml = sitemapXml(profile, [project]);

		for (const path of ['/', '/bio', '/projects/demo']) expect(xml).toContain(`<loc>${profile.siteUrl}${path}</loc>`);
	});

	it('produces JSON-LD that cannot close its script tag', () => {
		const json = personJsonLd({ ...profile, name: 'A </script> B' });

		expect(json).not.toContain('</script>');
		expect(JSON.parse(json)['@type']).toBe('Person');
	});

	it('gives no-JavaScript visitors the name, links, and escaped text', () => {
		const html = noscriptHtml({ ...profile, business: 'a <b> & c' }, [project]);

		expect(html).toContain('<h1>Seamus Robertson</h1>');
		expect(html).toContain('href="/projects/demo.md"');
		expect(html).toContain('a &lt;b&gt; &amp; c');
	});
});

describe('share image', () => {
	const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
	const image = /property="og:image" content="([^"]+)"/.exec(html)?.[1];

	it('is an absolute URL on the site that points at a file in public/', () => {
		expect(image?.startsWith(`${profile.siteUrl}/`)).toBe(true);
		expect(existsSync(resolve(process.cwd(), 'public', image!.slice(profile.siteUrl.length + 1)))).toBe(true);
	});

	it('has alt text and a large-card Twitter tag using the same image', () => {
		expect(html).toMatch(/property="og:image:alt" content="[^"]+"/);
		expect(html).toContain('name="twitter:card" content="summary_large_image"');
		expect(html).toContain(`name="twitter:image" content="${image}"`);
	});
});

describe('robots.txt', () => {
	const robots = readFileSync(resolve(process.cwd(), 'public/robots.txt'), 'utf8');

	it('welcomes ordinary crawlers and points at the sitemap', () => {
		expect(robots).toMatch(/User-agent: \*\nAllow: \//);
		expect(robots).toContain(`Sitemap: ${profile.siteUrl}/sitemap.xml`);
	});

	it('asks the AI training crawlers to stay out, without blocking search or on-demand fetching', () => {
		for (const bot of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot', 'Applebot-Extended']) {
			expect(robots).toContain(`User-agent: ${bot}`);
		}
		for (const bot of ['Googlebot', 'ChatGPT-User', 'OAI-SearchBot', 'Claude-User', 'Claude-SearchBot']) {
			expect(robots).not.toContain(`User-agent: ${bot}`);
		}
		expect(robots).toMatch(/User-agent: Omgilibot\nDisallow: \//);
	});
});
