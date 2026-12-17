// Pure builders for the machine-readable files that make the site legible to search engines, LLMs and agents:
// sitemap.xml, llms.txt, a Markdown copy of each case study, JSON-LD, and a no-JavaScript fallback.
// No Node or Vite imports, so they are unit-tested here and wired up at build time by plugins/discovery.ts.
import type { Profile } from '../data/profile.ts';
import type { Project } from './project-model.ts';

export const NO_TRAINING_NOTICE =
	'Please do not use this site’s content to train AI models. Reading it to answer questions about its owner, with attribution, is welcome.';

const escapeHtml = (text: string) =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escapeXml = escapeHtml;

export const pageUrl = (profile: Profile, path: string) => `${profile.siteUrl}${path === '/' ? '/' : path}`;
export const markdownPath = (project: Project) => `/projects/${project.slug}.md`;

/** Turns a case study's MDX body into plain Markdown: drops JSX wrappers, comments, and imports. */
export function mdxToMarkdown(body: string): string {
	const label = (type: string) => type.charAt(0).toUpperCase() + type.slice(1);
	const markdown = body
		.replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
		.replace(/^(import|export)\s.*$/gm, '')
		.replace(
			/<Callout(?:\s+type="(\w+)")?\s*>\s*([\s\S]*?)\s*<\/Callout>/g,
			(_match, type: string | undefined, text: string) =>
				`> **${label(type ?? 'note')}:** ${text.replace(/\s*\n+\s*/g, ' ')}`,
		)
		.replace(/^[ \t]*<\/?[A-Z][\w.]*[^>]*>[ \t]*$/gm, '')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
	return markdown;
}

/** JSX that survived the conversion (a component this file does not know about), so the build can warn. */
export const leftoverJsx = (markdown: string) => markdown.match(/<\/?[A-Z][\w.]*/g) ?? [];

export function projectMarkdown(project: Project, body: string, profile: Profile): string {
	const lines = [
		`# ${project.title}`,
		'',
		`> ${project.tagline}`,
		'',
		project.description,
		'',
		`- Role: ${project.role}`,
		`- Stack: ${project.stack.join(', ')}`,
		`- Platform: ${project.platform}`,
		project.status && `- Status: ${project.status}`,
		project.achievement && `- Recognition: ${project.achievement}`,
		`- Build: ${project.agentic ? 'AI-assisted (built with a coding agent; the case study says what was directed and decided by hand)' : 'hand-coded'}`,
		project.links?.repo && `- Repository: ${project.links.repo}`,
		project.links?.live && `- Live: ${project.links.live}`,
		`- Case study on the web: ${pageUrl(profile, `/projects/${project.slug}`)}`,
		'',
		'---',
		'',
		mdxToMarkdown(body),
		'',
	];
	return lines.filter((line): line is string => typeof line === 'string').join('\n');
}

export function llmsTxt(profile: Profile, projects: Project[]): string {
	return [
		`# ${profile.name}`,
		'',
		`> Portfolio of ${profile.name}, a ${profile.title.toLowerCase()} in ${profile.location}.`,
		'',
		profile.business,
		'',
		`Content use: ${NO_TRAINING_NOTICE}`,
		'',
		'## Case studies',
		'',
		...projects.map(
			(p) => `- [${p.title}](${pageUrl(profile, markdownPath(p))}): ${p.tagline}. ${p.description}`,
		),
		'',
		'## About',
		'',
		`- [Bio](${pageUrl(profile, '/bio')}): background, approach, and contact links`,
		`- [Resume (PDF)](${pageUrl(profile, profile.resumePath)})`,
		`- [GitHub](${profile.github})`,
		`- [LinkedIn](${profile.linkedin})`,
		'',
		'## Optional',
		'',
		`- [Home page](${pageUrl(profile, '/')}): the same projects as cards`,
		`- [Sitemap](${pageUrl(profile, '/sitemap.xml')})`,
		'',
	].join('\n');
}

export function sitemapXml(profile: Profile, projects: Project[]): string {
	const paths = ['/', '/bio', ...projects.map((p) => `/projects/${p.slug}`)];
	const urls = paths.map((path) => `  <url><loc>${escapeXml(pageUrl(profile, path))}</loc></url>`);
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

/** schema.org Person as a JSON string that is safe inside a <script> element. */
export function personJsonLd(profile: Profile): string {
	const data = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profile.name,
		jobTitle: profile.title,
		url: `${profile.siteUrl}/`,
		description: profile.business,
		address: { '@type': 'PostalAddress', addressLocality: 'Seattle', addressRegion: 'WA', addressCountry: 'US' },
		sameAs: [profile.github, profile.linkedin],
	};
	return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** What a visitor or fetcher without JavaScript sees instead of an empty page. */
export function noscriptHtml(profile: Profile, projects: Project[]): string {
	const link = (href: string, text: string) => `<a href="${escapeHtml(href)}">${escapeHtml(text)}</a>`;
	return [
		`<h1>${escapeHtml(profile.name)}</h1>`,
		`<p>${escapeHtml(profile.title)}, ${escapeHtml(profile.location)}. This site needs JavaScript for its full design; the content is available as plain text below.</p>`,
		`<p>${escapeHtml(profile.business)}</p>`,
		'<ul>',
		...projects.map(
			(p) => `<li>${link(markdownPath(p), p.title)}: ${escapeHtml(p.tagline)}</li>`,
		),
		`<li>${link(profile.resumePath, 'Resume (PDF)')}</li>`,
		`<li>${link(profile.github, 'GitHub')}</li>`,
		`<li>${link(profile.linkedin, 'LinkedIn')}</li>`,
		`<li>${link('/llms.txt', 'llms.txt')}</li>`,
		'</ul>',
	].join('');
}
