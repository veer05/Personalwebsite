# Veeresh Mahashetti — Portfolio

Personal portfolio for **Veeresh Mahashetti**, Staff-level AI & Software Engineer in the San Jose / San Francisco Bay Area.

The site is a static Vite + React + TypeScript app. It is ready for Vercel’s free tier and does not need a custom backend.

## Stack

- Vite, React 19, TypeScript
- Tailwind CSS v4
- Three.js via React Three Fiber
- Vitest + Testing Library
- Playwright smoke checks

## Commands

```bash
npm install
npm run dev          # local dev server
npm test             # unit + component tests
npm run build        # typecheck + production build
npm run preview      # serve the production build
npm run test:e2e     # Playwright smoke checks (run after build)
```

## Architecture

```
src/
  data/portfolio.ts          # single source of verified facts + case-study slots
  components/                # page sections and interactive controls
  scene/                     # Three.js background objects + WebGL fallback
  hooks/                     # reduced motion, WebGL detection, pointer/scroll
  App.tsx                    # page composition and interaction state
e2e/smoke.spec.ts            # Playwright smoke checks
```

Verified experience, education, and public links live only in `src/data/portfolio.ts`. Do not invent Tesla project names, metrics, or internal details.

## Updating case studies

Open `src/data/portfolio.ts` and edit the `caseStudies` array. Each slot currently has:

- `status: 'draft-placeholder'`
- a visible `placeholderLabel`
- an empty `highlights` list

When real highlights are ready:

1. Replace `summary` with the verified write-up.
2. Fill `highlights` with real, approved bullets.
3. Change `status` away from `draft-placeholder` only after the copy is real.
4. Update `CaseStudies.tsx` if the placeholder badge should disappear.
5. Run `npm test` and `npm run build`.

## TDD workflow

1. Add or adjust a test in `src/**/*.test.ts(x)` or `e2e/`.
2. Run `npm test` and confirm the new assertion fails for the right reason.
3. Implement the smallest change that makes it pass.
4. Run `npm test` and `npm run build` before opening a pull request.

## Deploy

Vercel can build this repo with the default Vite settings:

- Build command: `npm run build`
- Output directory: `dist`

Do not deploy until Veeresh asks for a live publish.
