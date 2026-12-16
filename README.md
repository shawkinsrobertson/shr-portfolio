# Seamus Robertson — Front-End Portfolio

A portfolio site for a remote React/TypeScript developer: a short introduction, a grid of projects, and a long-form case study for each one. The site is also a portfolio piece in its own right, so it is built to the standard it claims to demonstrate: WCAG 2.2 AA, tested, and themeable.

The app lives in [`portfolio/`](portfolio). Planning documents live in [`Claude/`](Claude).

## Stack

| Area | Choice |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite |
| Routing | React Router |
| Content | MDX, one file per project, with YAML frontmatter |
| Styling | Plain CSS with design tokens (CSS custom properties), no CSS framework |
| Testing | Vitest, Testing Library, `vitest-axe` |
| Lint | Oxlint |
| CI | GitHub Actions |
| Hosting | Cloudflare (static assets, SPA fallback via `wrangler.jsonc`) |

## Getting started

```sh
cd portfolio
npm ci
npm run dev        # local dev server
```

| Script | Purpose |
| --- | --- |
| `npm run build` | Typecheck, then production build to `dist/` |
| `npm test` | Run the full test suite once |
| `npm run lint` | Oxlint |
| `npm run typecheck` | `tsc -b` |
| `npm run prelaunch` | Launch gate: fails until every placeholder (resume, headshot, screenshots) is replaced |

CI runs lint, typecheck, tests, build, and `npm audit` on every push and pull request.

## Project structure

```
portfolio/src/
  app/           Layout shell (skip link, nav, main landmark, footer)
  components/    Nav, Hero, ProjectCard, Badge, ThemeSwitcher, Footer, MDX components
  content/       One .mdx file per case study, plus its images
  data/          Site-wide data (contact links, resume, headshot)
  lib/           Project loading and publish rules, theme logic
  pages/         Home, Case study, Bio, 404
  styles/        Tokens, base styles, per-theme files, contrast checks
```

## Key decisions

**Case studies are MDX.** Each project is one `.mdx` file with typed frontmatter (title, stack, role, status, links, images, `draft`). Writing in prose stays easy, while the MDX component mapping supplies `Figure`, `Callout`, `CodeBlock`, and `Decision` blocks that record trade-offs. Headings are shifted so every page has exactly one `h1`. Links go through a safe-link component. A project with `draft: true` is excluded from the home grid, routes, and previous/next navigation, so unfinished work stays hidden.

**Accessibility is a requirement.** The target is WCAG 2.2 AA on every route in every theme.
- Semantic landmarks, a skip link, and a heading outline that doesn't skip levels.
- A keyboard- and touch-friendly disclosure for the Projects menu (not hover-only).
- Project cards use a stretched title link, so screen readers announce a clean link name instead of the whole card.
- `prefers-reduced-motion` is honored.
- `vitest-axe` runs against each page, and unit tests check the contrast ratio of every theme's token pairs, so a palette change that breaks AA fails the build.

**Themes are token-driven.** Light, dark, and opossum ship today. A theme is a set of CSS custom properties applied through `data-theme` on `<html>`.
- The default follows `prefers-color-scheme`, and the user's choice is saved in `localStorage` (with storage failures handled).
- A small external script sets the theme before first paint, so there is no flash of the wrong theme and no CSP `unsafe-inline` is needed.
- Each theme uses one accent color, and every theme has an `enabled` flag. A theme is switched on only after it passes contrast and axe checks. Glass is built but still switched off because it hasn't passed yet.

**Hand-coded vs. agentic work is labeled.** Each project card carries a badge saying whether the project was hand-coded or built with AI assistance. I'd rather be upfront about how I work than leave a reviewer guessing.

**No contact form.** Contact is links only (email, LinkedIn, GitHub), which means no backend and no spam surface. Resume access is always visible.

**Static hosting.** The site is a static SPA on Cloudflare, with no server runtime to maintain or secure.

**A launch gate for placeholders.** `npm run prelaunch` is a test that is meant to fail until the placeholder resume, headshot, and screenshots are replaced. It is excluded from normal test runs and CI so it can't block routine work.

## Projects featured

Hand-coded: Doing (vanilla JS task manager), Weathering Heights (React weather app), Void Onboarding Form (React, Leaflet, Resend). Built with AI assistance: SimpleSet, Shelby, No Guts No Glory. Scavenger Hunt and Scream Recorder are drafts and stay hidden until their case studies are complete.

## Process notes

How the site was planned and built is documented in [`Claude/`](Claude): the original intent (`intent.md`), the requirements and audit (`SPEC.md`), the phased build plan with actuals (`PLAN.md`), and daily progress notes (`daily-notes.md`).
