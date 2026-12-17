# UI

## Tokens (`src/styles.css`)

- Surfaces: canvas, surface, sunken, primary-tint
- Text: ink, ink-soft, primary-strong, on-primary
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
- Phase 2, to build: status badge, callout, step card, document card, responsive table, TOC

## Adding a page

- Id + menu group: `src/app/core/routing/pages.ts`
- Route: `src/app/app.routes.ts`; replace `comingSoon(id)`, drop `noindex`
- Text: `pages.<id>.title` and `.description` (also used for SEO)

## Rules

- Breakpoints: Tailwind defaults; full header nav from `lg` (1024)
- Dark: semantic tokens switch alone; `dark:` only for exceptions
- RTL: logical utilities; mirror directional icons; `dir="ltr"` on brand, codes, URLs
- Maps and geography are never mirrored
- Hide chrome in print: `print:hidden`
