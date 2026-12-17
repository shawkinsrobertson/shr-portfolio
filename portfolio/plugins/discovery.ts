// Emits the machine-readable discovery files at build time, from the same MDX content and profile the site uses,
// so they cannot drift from the pages: /sitemap.xml, /llms.txt, and /projects/<slug>.md for each published case study.
// It also injects schema.org JSON-LD and a no-JavaScript fallback into index.html.
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { parse } from 'yaml';
import { profile } from '../src/data/profile.ts';
import {
	leftoverJsx,
	llmsTxt,
	markdownPath,
	noscriptHtml,
	personJsonLd,
	projectMarkdown,
	sitemapXml,
} from '../src/lib/discovery.ts';
import { selectPublished, validateFrontmatter, type Project } from '../src/lib/project-model.ts';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

interface Entry {
	project: Project;
	body: string;
}

function readPublished(dir: string): Entry[] {
	const entries: Entry[] = [];
	for (const file of readdirSync(dir).filter((name) => name.endsWith('.mdx'))) {
		const source = readFileSync(resolve(dir, file), 'utf8');
		const match = FRONTMATTER.exec(source);
		if (!match) continue;
		const raw: unknown = parse(match[1]);
		if (validateFrontmatter(raw).length > 0) continue;
		entries.push({ project: raw as Project, body: source.slice(match[0].length) });
	}
	const published = selectPublished(entries.map((entry) => entry.project));
	return published.map((project) => entries.find((entry) => entry.project === project) as Entry);
}

export function discovery(): Plugin {
	const contentDir = resolve(import.meta.dirname, '../src/content/projects');

	return {
		name: 'discovery-files',
		transformIndexHtml() {
			const projects = readPublished(contentDir).map((entry) => entry.project);
			return [
				{ tag: 'script', attrs: { type: 'application/ld+json' }, children: personJsonLd(profile), injectTo: 'head' },
				{ tag: 'noscript', children: noscriptHtml(profile, projects), injectTo: 'body-prepend' },
			];
		},
		generateBundle() {
			const entries = readPublished(contentDir);
			const projects = entries.map((entry) => entry.project);
			const emit = (fileName: string, source: string) => this.emitFile({ type: 'asset', fileName, source });

			emit('sitemap.xml', sitemapXml(profile, projects));
			emit('llms.txt', llmsTxt(profile, projects));
			for (const { project, body } of entries) {
				const markdown = projectMarkdown(project, body, profile);
				const leftovers = leftoverJsx(markdown);
				if (leftovers.length > 0) {
					this.warn(`${project.slug}: unconverted JSX in the Markdown copy (${[...new Set(leftovers)].join(', ')})`);
				}
				emit(markdownPath(project).slice(1), markdown);
			}
		},
	};
}
