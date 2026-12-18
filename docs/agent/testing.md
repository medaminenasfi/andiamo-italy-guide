# Testing

## Commands

- `npm test`: content compiler (`scripts/content/*.test.mjs`) + unit (Vitest, `src/**/*.spec.ts`)
- `npm run build && npm run e2e`: Playwright on the production build, files `e2e/`
- First time: `npx playwright install chromium`
- Stale results: stop any preview server on 4300 and rebuild

## What to test

- Unit: every service, key components, data files against their schema
- e2e per page and language: one h1, no console error or warning, no overflow at 11 widths, 320 to 1920 (`e2e/pages.spec.ts`)
- e2e: axe in light and dark, touch targets ≥ 44px, keyboard flows
- New non-content page: add its path to `PAGES` in `e2e/pages.spec.ts`
- Look at screenshots at QA sizes, in fr and ar

## Gotchas

- App tests use `localizationProviders` + `provideRouter`, not `appConfig` (its blocking navigation hangs)
- e2e: a select or a link query changed before hydration is reset by it; retry with `expect(...).toPass()` or wait for a post-hydration `href`

## Lighthouse

- `npm run build && npm run preview`, then `npx lighthouse http://localhost:4300/<page>` with `CHROME_PATH` set to Playwright's Chromium
- Last run 2026-12-18 (home, /ar/parcours/dossier-visa, /programmes, /budget): Performance 94–99, others 100

## Targets

- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- Initial bundle: warning 425 kB, error 500 kB raw (`angular.json`); about 106 kB transferred
