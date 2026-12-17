# Resume scaffold: Seamus Robertson

> Draft scaffold, 2026-12-16. Everything in `[BRACKETS]` is for you to fill in. Nothing here invents employers, dates, or metrics.
> Target: one page, single column, plain text-friendly (ATS safe), exported to PDF at `portfolio/public/resume/seamus-robertson-resume.pdf`.
> Note: the GreatFrontEnd article could not be fetched (HTTP 429), so the structure below follows standard junior/career-changer front-end resume conventions, not their exact template. Compare against the article once you can open it.

---

## Header

**Seamus Robertson**
Front-End Developer · Seattle, WA (open to remote)
shrobertson@proton.me · linkedin.com/in/seamushrobertson · github.com/shawkinsrobertson · [portfolio URL]

> Use the portfolio URL as the first link. Add a custom domain once live.

## Summary (2 lines max)

Front-end developer with a decade of healthcare experience, building accessible React and TypeScript products. Shipped [N] projects end to end, including an AI-integrated diabetes tool placed in the Top 100 at the Kanz AI Hackathon (July 2026).

> Tailor the first clause to each job: "React/TypeScript developer" for startups, etc.

## Technical skills

- **Languages:** TypeScript, JavaScript, HTML, CSS, [Kotlin]
- **Frameworks and libraries:** React, React Native (Expo), React Router, Vite, [Leaflet]
- **Testing and quality:** Vitest, Testing Library, vitest-axe, Oxlint, GitHub Actions CI
- **Backend and services:** Supabase, Netlify, Cloudflare, Open-Meteo API, Claude API, [n8n]
- **Practices:** WCAG 2.2 AA accessibility, responsive/mobile-first design, design tokens and theming, MDX content
- **Tools:** Git/GitHub, Figma, [Claude Code / agentic workflows]

> Only list what you'd be comfortable being quizzed on. Drop Kotlin if the NGNG app was mostly agent-written and you can't discuss it.

## Projects

Put these above Experience, since they are your strongest evidence. Format: name, stack, links on one line, then 2–3 bullets.

**Portfolio site** · React, TypeScript, Vite, MDX, Vitest · [live link] · [repo]
- Built a themeable (light, dark, opossum) portfolio with MDX case studies and typed frontmatter, so adding a project means adding one file.
- Enforced WCAG 2.2 AA with vitest-axe page tests and automated contrast checks on every theme token pair; CI runs lint, typecheck, tests, build, and audit on each push.
- [Optional: Lighthouse scores once measured, e.g. "Lighthouse [N]/100 across all four categories"]

**Shelby** · React Native, TypeScript, Claude API, n8n, Nightscout · [repo](https://github.com/shawkinsrobertson/mdi-pump-assistant)
- Designed and built a prototype treatment logger and glucose prediction assistant for people with type 1 diabetes on multiple daily injections, adapting the open-source oref0 algorithm for fixed basal injections.
- Top 100 at the Kanz AI Hackathon (July 2026).
- [Your role: what did you decide vs. what did the agent produce? One honest clause is a strength here.]

**SimpleSet** · React, TypeScript, Supabase, PWA · [live](https://simple-set.netlify.app/docs/) · [repo](https://github.com/shawkinsrobertson/simpleset)
- Built a PWA that imports workout plans from documents, spreadsheets, PDFs, or Google Drive and turns them into a daily log with PRs, streaks, and progress tracking.
- [Add one bullet on a technical decision or problem you solved, e.g. import parsing, offline behavior, auth.]

**Weathering Heights** · React, TypeScript, Vite, Open-Meteo · [live](https://shawkinsrobertson.github.io/weathering/) · [repo](https://github.com/shawkinsrobertson/weathering)
- Hand-coded a responsive weather app with location search and current, hourly, and seven-day forecasts.
- [One bullet on a real decision: data fetching, error/empty states, units, accessibility.]

**Void Onboarding Form** · React, TypeScript, Leaflet, Resend · [live](https://void-onboarding.netlify.app/) · [repo](https://github.com/shawkinsrobertson/void-onboarding-form)
- Hand-coded a multi-step onboarding form with generated names, an interactive country map, and emailed submissions.
- [One bullet on form validation, step state, or accessibility.]

> Pick the best 3–4 for the page. Suggested: Portfolio site, Shelby, one hand-coded React app (Weathering Heights), and SimpleSet. Doing (vanilla JS) and No Guts No Glory can stay on the site only.
> Bullet formula: **action verb + what you built + how (tech/decision) + result**. Use a number only if it's real.

## Experience

**[Job title]** · [Organization] · [City, State] · [Mon YYYY] – [Mon YYYY]
- [Strongest transferable bullet: e.g. translated complex clinical concepts into plain-language patient education, with a scale or outcome if you have one.]
- [Bullet on working with cross-functional teams, tooling, data, or process improvements.]
- [Bullet on any software, EHR, or automation you built or improved.]

> You said you have ten years in healthcare. Summarize older roles in one line each, and spend your bullets on the 1–2 roles that best show communication, systems thinking, and ownership. Healthcare also signals comfort with privacy and accessibility, which is relevant to the health-tech roles you're targeting.

## Education and certifications

**[Degree / program]** · [Institution] · [Year]
[Relevant certification, bootcamp, or course, if any]

## Optional: Additional

- Twenty years of hands-on work with type 1 diabetes technology, including open-source automated insulin delivery (AID) systems. (Strong credibility for health-tech roles.)
- [Writing, speaking, open-source contributions]

---

## Checklist before exporting

- [ ] One page, 10–11pt, standard fonts, no tables, icons, or photo
- [ ] Every link is clickable in the PDF and live
- [ ] Each project has a working live link or repo, and matches what the portfolio says
- [ ] Agentic vs. hand-coded labeled the same way as on the site
- [ ] Metadata stripped from the PDF (author, edit history); then replace the placeholder at `portfolio/public/resume/seamus-robertson-resume.pdf`
- [ ] Run `npm run prelaunch` in `portfolio/` to confirm the placeholder is gone
- [ ] Keep a tailored copy per application (reorder skills and projects to match the posting)

## Questions I need you to answer to finish it

1. Healthcare roles: titles, employers, dates, and 2–3 accomplishments each.
2. Education and any certifications.
3. For Shelby, SimpleSet, and NGNG: what you directed and decided vs. what the agent wrote.
4. Portfolio live URL / custom domain.
