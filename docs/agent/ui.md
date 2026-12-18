# UI

## Tokens (`src/styles.css`)

- Identity: Italian green leads, red highlights, deep navy text. Flag colours as thin accents only
- Surfaces: canvas, surface, sunken, primary-tint, accent-tint, navy (footer, `.on-navy` resets text colours)
- Text: ink, ink-soft, primary (#007a3a, AA on every light surface), primary-strong, on-primary, on-accent
- Status: official, unverified, testimony, danger (+ `-tint`)
- Decorative: brand (#009246 flag green), accent (#ce2b37 flag red, also AA text), line, control
- Sizes: `touch` (44px), `rounded-control`, `rounded-card`, `max-w-page`, `shadow-card`, `shadow-lifted`, `ease-out-soft`
- Classes: `page`, `card`, `card-interactive` (whole-card link), `eyebrow`, `tricolore`, `nav-link`, `button-primary`, `button-secondary`, `icon-button`, `drawer`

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
- `appReveal`: fades in below-the-fold content on scroll; never with reduced motion or in print
- `app-route-map`: animated Tunis → Italia SVG route (`shape` wide or tall, milestone states, progress 0–1); geometry in `core/services/route-geometry.ts`
- `/parcours` journey: `buildJourney` (`core/services/journey.ts`) maps guide steps to checklist items; icons in `features/parcours/step-icons.ts`
- `app-progress-ring`: decorative percent ring (`large` for the page total); `.checkbox` is a custom box, native in forced-colours mode
- `/checklists#universitaly` (`features/checklists/universitaly-statuses`): status flow; pill colours follow Universitaly (navy sent, red refused, green forwarded); hidden in print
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
- Motion: CSS transitions, router view transitions, `requestAnimationFrame` for the route; no animation library. Infinite animations stop under `prefers-reduced-motion`
