# Decisions

## Product

- **Target year 2027/28.** Rules shown are the latest published (2026/27), always labelled as such and "to be confirmed". A 2026/27 date is never presented as a 2027/28 date.
- **Three statuses:** Officiel, À vérifier, Témoignage (facts the source guide marks neither way).
- **French first.** Arabic and English content drafts come later, marked "traduction non relue" until reviewed.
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
- **Placeholder page for unbuilt sections,** set to `noindex`, so navigation never leads to a 404.
- **`marked` runs at build time** (`scripts/build-content.mjs`): Markdown becomes typed blocks, one lazy chunk per page and language. No parser is sent to phones, and an invalid status, source or internal link stops the build.
- **Titles and key facts are translated before bodies:** an `ar` or `en` file without a body shows the French body with a notice, and is `noindex` until translated.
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
- **`.ics` built in the browser** (`core/services/ics.ts`), all-day events, no reminder: no dependency, nothing sent.
