# Seamus Robertson

Front-End Developer | React, TypeScript, JavaScript
Seattle, WA (open to remote) | shrobertson@proton.me | seamusrobertson.me
linkedin.com/in/seamushrobertson | github.com/shawkinsrobertson

## Summary

Front-end developer with a UX/UI design background and eight years in healthcare. Builds accessible, tested React and TypeScript apps from Figma to deployment, including a Top 100 entry at the Kanz AI Hackathon (2026).

## Technical Skills

**Languages:** JavaScript (ES6+), TypeScript, HTML5, CSS3
**Frameworks and Libraries:** React, React Router, React Native (Expo), Vite, Tailwind CSS, Leaflet
**Testing and Quality:** Vitest, React Testing Library, vitest-axe, Oxlint, GitHub Actions (CI)
**APIs, Data, and Hosting:** REST APIs, Supabase, IndexedDB, localStorage, Netlify, Cloudflare, Claude API, n8n
**Practices and Tools:** WCAG 2.2 AA, responsive design, design tokens, Git and GitHub, Figma, Claude Code

## Projects

**Shelby, AI diabetes assistant (AI-assisted build)** | React Native (Expo), TypeScript, n8n, Claude API, Nightscout | github.com/shawkinsrobertson/mdi-pump-assistant
- Top 100, Kanz AI Hackathon (July 2026). Wrote the spec and Figma designs for a treatment logger and glucose prediction app for people with type 1 diabetes on injections. Claude Code implemented it, and I tested every build on-device against live CGM data.
- Adapted the open-source oref0 algorithm to suggest carbs instead of basal changes for fixed basal doses. Chose offline CGM ingestion through a local broadcast over follower accounts.
- Found a Nightscout sync cap that dropped most of a day's treatments and specified the cursor-based pagination that fixed it. Kept the app out of the app stores until its flat basal model gets clinical review.

**SimpleSet (AI-assisted build)** | React, TypeScript, Vite, Tailwind CSS, IndexedDB, Supabase | simple-set.netlify.app
- Directed and tested a PWA that imports workout plans from .docx, .xlsx, PDF, or Google Drive into a local-first tracker with PRs, streaks, and a completion heatmap. Wrote user stories for each build session; Claude Code built against them and reported back.
- Designed the review grid, which lets users edit and reorder an imported plan before saving. Added Drive sync so a revised plan updates the local copy.
- Put AI parsing of image-based PDFs behind Supabase auth with a limit of 10 calls per user per day, tracked in a Postgres table, so API costs stay bounded.

**Weathering Heights (hand-coded)** | React, TypeScript, Vite, Open-Meteo API | shawkinsrobertson.github.io/weathering
- Built a responsive weather app with location search and current, hourly, and seven-day forecasts from the Open-Meteo API.
- Moved API and unit logic into custom hooks; handled loading, error, and empty states; saved unit preference in localStorage.

**Void Onboarding Form (hand-coded)** | React, TypeScript, React Router, Leaflet, Resend | void-onboarding.netlify.app
- Built a multi-step form with shared step state, name and place generators, a Leaflet country map, and emailed submissions.
- Validated input in the browser and on a server layer that keeps API keys private, with retry and error states for each service.

**Portfolio site (hand-coded)** | React, TypeScript, Vite, MDX, Vitest | seamusrobertson.me
- Themeable site with MDX case studies; axe and contrast tests enforce WCAG 2.2 AA, and CI runs lint, tests, and build on each push.

## Experience

**Founder, Fitness Coach and Licensed Massage Therapist** | RADIX Strength + Recovery (private practice) | Seattle, WA and Remote | Sep 2018 – Present
- Design individualized strength and mobility programs from assessment through progressive cycles, adapting to pain, limitations, and available equipment. Coach remotely through Everfit with weekly check-ins and monthly video calls.
- Delivered 3,000+ massage treatment sessions, keeping SOAP notes and translating injury and treatment plans into plain-language guidance.
- Collaborate with chiropractic and physical therapy teams, including care for motor vehicle accident patients.
- Built a tiered coaching program, client guides, and landing pages for the practice.

**UX/UI Designer and SEO Specialist** | Freelance | Seattle, WA | 2022 – Present
- Led research, information architecture, prototyping, and developer handoff for Beyond Habits (mobile app) and Ashtrei (B2B e-commerce).
- Ran user interviews and usability testing for entrepreneurs in fitness, coaching, and education. Traffic rose 59–150% across client sites (analytics, before vs. after redesign), and moving the newsletter signup above the fold lifted sign-ups 86%.

## Education and Certifications

**freeCodeCamp** | Responsive Web Design and JavaScript Certifications | 2026
**B.A., Religious Studies** | Mars Hill University | 2010

---

## Open items before export
- Optional one-liner (room permitting): "Twenty years of hands-on experience with type 1 diabetes technology, including open-source automated insulin delivery."
- Add live and repo links to every project; make them clickable in the PDF.
- Export to PDF, strip metadata, and place it at `portfolio/public/resume/seamus-robertson-resume.pdf`, then run `npm run prelaunch` in `portfolio/`.
