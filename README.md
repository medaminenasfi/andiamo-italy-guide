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

## Edit the content

- Guide pages: edit `content/fr/**/*.md`, then the same file in `content/ar/` and `content/en/`. Syntax and front matter: `docs/agent/content.md`.
- Programmes, dates, costs, glossary, checklists: `data/*.json`. The build stops on a broken date, URL or duplicate id.
- Every fact needs its official link. Anything not confirmed is marked `{verifier}` and listed in `docs/TODO-CONTENT.md`.
- Arabic and English pages show "traduction non relue" until a reader checks them and adds `reviewed: true` to their front matter.

## Deploy (Cloudflare Pages)

The site is static files only: any free static host works. With Cloudflare Pages:

1. Push the repository to GitHub or GitLab.
2. In Cloudflare, create a Pages project connected to the repository.
3. Build command: `npm run build`. Output directory: `dist/studia-italia/browser`.
4. Add the environment variable `NODE_VERSION` with the Node version given above.
5. Deploy, then open a few pages in each language and an unknown URL (it should show the 404 page).

Once the public address is known:

1. Put it in `url` in `src/app/core/config/site.config.ts`, without a trailing slash.
2. Rebuild: canonical and language links are added to each page, and `sitemap.xml` is generated and referenced in `robots.txt`.
