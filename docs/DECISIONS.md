# Decisions

## Product

- **Target year 2027/28.** Rules shown are the latest published (2026/27), always labelled as such and "to be confirmed". A 2026/27 date is never presented as a 2027/28 date.
- **Three statuses:** Officiel, À vérifier, Témoignage (facts the source guide marks neither way).
- **French first.** Every page has Arabic and English drafts, marked "traduction non relue" until reviewed; French is the reference.
- **Official rule first** when a testimony contradicts it.

## Technical

- **Language in the URL** (`/`, `/ar`, `/en`), not only in localStorage: each language is indexable and prerendered in the right direction. Storage only remembers the explicit choice, used when opening `/`.
- **Static output** (`outputMode: static`): no server or Express. `scripts/postbuild.mjs` publishes one `404.html` per language.
- **Blocking initial navigation:** translations are ready before hydration, which avoids a flash of empty text.
- **Translations are lazy chunks** loaded with `import()`: no HTTP client, only one language downloaded.
- **TypeScript 6.0:** Angular 22 does not support TypeScript 7.
- **Tailwind 4 tokens live in `src/styles.css`** (`@theme`), since version 4 is configured in CSS. Colours are semantic, so components rarely need `dark:`.
- **Inline script in `index.html`** sets the theme and remembered language before first paint.
- **Native `<dialog>` for the menu:** focus trap, Escape and inert background without a library.
- **Every menu page must have a route:** the placeholder used while sections were built is gone, and a page id without a route fails the build.
- **`marked` runs at build time** (`scripts/build-content.mjs`): Markdown becomes typed blocks, one lazy chunk per page and language. No parser is sent to phones, and an invalid status, source or internal link stops the build.
- **French fallback kept for new pages:** an `ar` or `en` file without a body shows the French body with a notice, and is `noindex` until translated.
- **Data files** (`data/*.json`) are compiled to typed modules with the content: a wrong field fails the type check, a duplicate id or unknown page stops the build. Labels are stored in the three languages.
- **Checklist item ids are permanent:** they are the keys saved on students' devices.
- **Saved progress is read after hydration,** so the first render matches the prerendered page.
- **Scam signs are not saved:** each listing starts fresh.
- **Own preview server** (`scripts/serve-dist.mjs`): reproduces static hosting 404s without a dependency.
- **Canonical and hreflang links are omitted** until `SITE.url` is set, rather than pointing to a guessed domain.
- **Programme filters live in the query string** (`?degree=master&lang=en`), read after hydration (no prerender mismatch) and written by the router with `replaceUrl` and `scroll: 'manual'`, so the language switcher keeps them.
- **Shared favourites are an explicit list** (`?ids=a,b`): someone opening the link sees the sender's selection, not their own favourites.
- **Fees and dates belong to the university,** not the programme: that is how the official sites publish them.
- **Researched programmes stay "À vérifier"** until the owner reviews them, even when read on the official site; each card shows the reading date.
- **Budget starts empty** and is prefilled only when the visitor picks a city, with the top of each official range; weekly figures become monthly (× 52 ÷ 12).
- **Programme access can be null** when the official page does not say it, rather than guessing open or limited.
- **`.ics` built in the browser** (`core/services/ics.ts`), all-day events, no reminder: no dependency, nothing sent.
- **Translations show "non relue"** until their front matter says `reviewed: true`; French stays the reference. Pages list the languages that have a body, for hreflang.
- **Sitemap built after prerender** from the HTML files that are not `noindex`, only when `SITE.url` is set; robots.txt is always published.
- **No offline mode for now:** it needs `@angular/service-worker` (a new dependency) and a cache strategy for content updates; to decide with the owner.
- **Italian identity, redesign 2026-12:** green primary, red for highlights, navy text and footer, flag only as thin tricolour lines. Text green is #007a3a, not the flag's #009246, to pass WCAG AA on light surfaces.
- **No animation library:** CSS transitions, router view transitions (`withViewTransitions`, skipped for query-only changes and reduced motion) and one `requestAnimationFrame` loop. Framer Motion is React-only.
- **Journey progress comes from the checklists** ticked on the device: a step is done when all its checklist items are, untracked when it has none. No other progress is assumed or stored.
- **Route drawn from Bézier maths** (`route-geometry.ts`), not measured in the DOM, so markers are prerendered and unit-tested.
- **Initial bundle warning raised to 425 kB** for the redesign's CSS; transfer stays about 106 kB and Lighthouse targets still apply.
- **Universitaly statuses as data** (`data/universitaly-statuses.json`): labels kept in Italian as on the site so students can match them; taken from one 2026/27 application, so marked Témoignage except the official Embassy step. The owner's screenshot itself (dates, universities) is never published.
