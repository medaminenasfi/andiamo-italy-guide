# StudiaItalia

Guide + tools site for Tunisian students going to study in Italy (target year 2027/28). FR default, AR (RTL), EN.

## Session rules

- Start: read only this file. Open `docs/agent/*.md` only when the task needs it.
- Phases 0–6. End of phase: build + lint + test + e2e, update `docs/agent/status.md` (≤ 15 lines, overwrite), short report, STOP, wait for user OK.
- New technical choice: 1–2 lines in `docs/DECISIONS.md`.
- Commit or push only when asked.
- Unclear or contradictory request: ask.

## Stack

- Angular 22: standalone, signals, OnPush, zoneless, static prerender (no server)
- TypeScript 6.0 strict (Angular 22 does not support 7)
- Tailwind 4: tokens in `src/styles.css`, no config file
- Transloco 8; `marked` at build time (not ngx-markdown)
- Vitest, Playwright + axe, ESLint, Prettier

## Commands

- dev: `npm start` (4200)
- build + prerender: `npm run build`; serve it: `npm run preview` (4300)
- test: `npm test`; lint: `npm run lint`; format: `npm run format`
- e2e: `npm run build && npm run e2e`

## Structure

- `src/app/core/`: config, models, routing, services
- `src/app/shared/`: reusable UI and pipes
- `src/app/layout/`: header, drawer, footer
- `src/app/features/`: one folder per page
- `src/i18n/`: interface text per language
- `content/`: Markdown pages; `content/source/` is the only source of truth
- `scripts/`: content compiler, postbuild, preview server
- `e2e/`: browser tests

## Hard rules

- Frontend only, static files, $0 hosting, no paid API. Ask before adding a dependency.
- Never invent facts, amounts, dates, links. Missing: `TODO: verify` + entry in `docs/TODO-CONTENT.md`.
- Badges: ✅ Officiel, 🔍 À vérifier, unmarked = Témoignage. Official rule first on conflict.
- 2026/27 rules = latest reference, "à confirmer". Never present as 2027/28. No "window closed" message.
- No personal data. Always link the official source.
- Mobile-first, 320–1920 px, no horizontal scroll, touch ≥ 44 px, tables become cards on mobile.
- Logical CSS only (`ms-`, `pe-`, `start`, `end`). WCAG AA. Light + dark.
- No `any`, inline styles, dead code; `!important` needs a comment. Components < 200 lines, logic in services.
- QA sizes: 390×844, 768×1024, 1920×1080.

## Read when needed

- Content or data: `docs/agent/content.md`
- Components or styling: `docs/agent/ui.md`
- Text or languages: `docs/agent/i18n.md`
- Tests or audits: `docs/agent/testing.md`
- Progress: `docs/agent/status.md`; full plan: `docs/PHASES.md`
- Why a choice was made: `docs/DECISIONS.md`
