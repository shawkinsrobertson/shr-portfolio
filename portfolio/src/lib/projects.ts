import type { ComponentType } from 'react';
import type { MDXProps } from 'mdx/types';
import { selectPublished, validateFrontmatter, type Project } from './project-model';

export * from './project-model';

// Loaded eagerly: each module carries both its frontmatter (for cards and nav) and its body.
// Splitting the bodies out needs the frontmatter extracted at build time instead (PLAN S3.6).
const modules = import.meta.glob<{ frontmatter: unknown; default: ComponentType<MDXProps> }>('../content/projects/*.mdx', {
	eager: true,
});
const imageUrls = import.meta.glob<string>('../content/projects/case-study-img/*', { eager: true, query: '?url', import: 'default' });

/** Every project whose frontmatter is structurally valid, drafts included. */
export function getAllProjects(): Project[] {
	return Object.values(modules)
		.map((module) => module.frontmatter)
		.filter((raw) => validateFrontmatter(raw).length === 0) as Project[];
}

export const getPublishedProjects = () => selectPublished(getAllProjects());

/** A published project by slug. Unknown and draft slugs return undefined, so callers show the 404 page. */
export const getProject = (slug: string | undefined) => getPublishedProjects().find((p) => p.slug === slug);

/** The published projects either side of `slug`, in display order. Both are undefined for an unpublished slug. */
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
	const published = getPublishedProjects();
	const index = published.findIndex((p) => p.slug === slug);
	if (index === -1) return {};
	return { prev: published[index - 1], next: published[index + 1] };
}

export const projectPath = (slug: string) => `/projects/${slug}`;

export const getProjectImageUrl = (file: string) => imageUrls[`../content/projects/case-study-img/${file}`];


/** The project's MDX body as a component. */
export const getProjectBody = (slug: string) => modules[`../content/projects/${slug}.mdx`]?.default;
