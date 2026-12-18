# UI

## Tokens (`src/styles.css`)

- Surfaces: canvas, surface, sunken, primary-tint
- Text: ink, ink-soft, primary-strong, on-primary
- Status: official, unverified, testimony, danger (+ `-tint`)
- Lines and accents: line, control, primary, accent (decorative only, not text)
- Sizes: `touch` (44px), `rounded-control`, `rounded-card`, `max-w-page`
- Classes: `page` (container), `button-primary`, `icon-button`, `drawer`

## Shared (`src/app/shared/`)

- `app-icon`: decorative line icon, arrows mirror in RTL
- `app-breadcrumb`: home > current page
- `app-language-switcher`: same page, other languages
- `app-theme-toggle`: light/dark
- `app-back-to-top`: appears after one screen
- `localePath` pipe: adds language prefix to links
- `app-status-badge`, `app-badge-legend`: verification status
- `content/`: page-header, page-facts, content-body, content-blocks, responsive-table, document-cards, table-of-contents, step-card, step-timeline, verification-note, page-navigation
- `app-progress-bar`, `app-confirm-dialog`; classes `button-secondary`, `checkbox`, `choice`, `field` (input, select), `text-link` (44px link), `tag`
- `app-icon [filled]`: solid icon, e.g. a saved favourite star
- `appRichHtml`: compiled HTML only; localizes internal links

## Adding a page

- Id + menu group: `src/app/core/routing/pages.ts`
- Route: `src/app/app.routes.ts` (the build fails if a page id has no route)
- Text: `pages.<id>.title` and `.description` (also used for SEO)
- Tool page: add to `TOOL_ROUTES`; Markdown page with own layout: `SECTION_PAGES`
- Guide page: only add `content/fr/<path>.md`; route and menu title exist

## Rules

- Breakpoints: Tailwind defaults; full header nav from `lg` (1024)
- Dark: semantic tokens switch alone; `dark:` only for exceptions
- RTL: logical utilities; mirror directional icons; `dir="ltr"` on brand, codes, URLs
- Maps and geography are never mirrored
- Hide chrome in print: `print:hidden`
