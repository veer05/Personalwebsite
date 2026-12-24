# CLAUDE.md

Guidance for Claude and other coding agents working in this repository.

## What this is

A static personal portfolio for Veeresh Mahashetti. Target audience: staff-level AI engineering roles. Aesthetic: bright studio canvas, Space Grotesk, sharp borders, restrained cobalt/teal/amber accents. Keep copy direct. No invented biography.

## Truth rules

Use only facts already present in `src/data/portfolio.ts`.

Allowed:

- Name, Bay Area location, staff-level positioning
- Last 3 years designing applications for AI agents, classification, and simulation
- Verified Tesla and Accenture titles/dates
- Verified Northeastern and JSS education
- LinkedIn `https://www.linkedin.com/in/veeresh-m`
- GitHub `https://github.com/veer05`
- Interests: Traveling, Coding, Investing

Forbidden:

- Invented project names, metrics, team sizes, or internal Tesla details
- Placeholder copy leaking into experience, education, or public links
- Fake testimonials or publications

Case studies are draft slots on purpose. Keep them labeled until real highlights are added to `src/data/portfolio.ts`.

## File layout

- `src/data/portfolio.ts` — edit content here first
- `src/components/` — UI sections
- `src/scene/` — hero 3D interest objects and WebGL fallback
- `src/App.tsx` — interest + motion state
- `src/**/*.test.ts(x)` — Vitest coverage
- `e2e/smoke.spec.ts` — Playwright smoke checks

## Commands

```bash
npm install
npm run dev
npm test
npm run build
npm run preview
npm run test:e2e
```

## TDD

Write or update tests before changing behavior. Cover:

- verified data integrity
- core sections and external URLs
- pillar switcher, interest selector, motion toggle
- accessibility names and landmarks

`npm test` and `npm run build` must pass before a change is done.

## How to add a real case study

1. Edit the matching object in `caseStudies` inside `src/data/portfolio.ts`.
2. Keep claims factual and approved by Veeresh.
3. Update tests if the placeholder label is intentionally removed.
4. Run `npm test && npm run build`.

## Hosting

Vercel-ready static build. Output directory is `dist`. Do not publish live unless explicitly asked.
