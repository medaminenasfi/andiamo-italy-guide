# StudiaItalia

Independent, non-official guide and tools for Tunisian students going to study in Italy, in French, Arabic and English. Repository: `andiamo-italy-guide`.

Static Angular site: no backend, no database, no paid service.

## Run it

Requires Node 24.15 or later (or 22.22.3 or later).

```bash
npm install
npm start          # development server on http://localhost:4200
npm run build      # prerendered site in dist/studia-italia/browser
npm run preview    # serves the build on http://localhost:4300
```

## Check it

```bash
npm run lint
npm test                          # unit tests
npx playwright install chromium   # first time only
npm run build && npm run e2e      # browser tests against the production build
npm run format
```

## Where things are

| Path                   | Content                                                  |
| ---------------------- | -------------------------------------------------------- |
| `content/source/`      | Source guide: the only source of truth for procedures    |
| `content/{fr,ar,en}/`  | Guide pages in Markdown, compiled by `npm run content`   |
| `src/i18n/`            | Interface text, one file per language with the same keys |
| `src/styles.css`       | Design tokens, light and dark themes                     |
| `src/app/core/`        | Configuration, routing and services                      |
| `src/app/layout/`      | Header, menu, footer                                     |
| `src/app/features/`    | One folder per page                                      |
| `docs/DECISIONS.md`    | Technical choices and why                                |
| `docs/TODO-CONTENT.md` | Missing or unverified information                        |

Site name, public URL and academic years are set in `src/app/core/config/site.config.ts`.
