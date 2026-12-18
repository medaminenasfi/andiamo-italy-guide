# Phases

**Now: Phase 6 done except the steps that need the owner (domain, hosting account, error contact).** Section numbers (§) refer to `content/source/guide-etudes-italie-tunisie.md`.

## Phase 0: Plan ✅

- [x] Stack, routes, components, data files, open questions

## Phase 1: Setup ✅

- [x] Angular, prerender, Tailwind tokens, ESLint, Prettier, tests
- [x] French, Arabic (RTL), English interface; light and dark themes
- [x] Header, menu, footer, breadcrumb, 404, first home page
- [x] Guide disclaimer (intro) in the footer

## Phase 2: Content engine and main pages ✅

Engine:

- [x] Markdown to pages at build time, French fallback notice
- [x] Badges Officiel, À vérifier, Témoignage; callouts; step card; document card; tables as cards on mobile; table of contents
- [x] "Dernière vérification" line and official links on every procedure page

Parcours:

- [x] §1 timeline, §2 translation, §3 DoV, §4 university choice, §5 language tests and TOLC
- [x] §6 application and Universitaly, §7 scholarship and housing file
- [x] §8 visa file: 8.1 student documents, 8.2 financial proof, 8.3 insurance, 8.4 official warnings
- [x] §9 Almaviva appointment, §8.5 practical tips (printed after §9 in the guide)
- [x] §10 testimony, with its warning about changed rules
- [x] Intro "Ce qui a changé en 2026/27"

Après l'arrivée:

- [x] §11 journey: plane, border, airport to city, in town
- [x] §12.1 permesso, 12.2 codice fiscale, 12.3 enrolment, 12.4 health, 12.5 bank, 12.6 learning Italian
- [x] §14 student work
- [x] First-week plan, SIM, transport (little in the guide: mark what is missing)

Logement:

- [x] §13 before leaving, two rental types, search sites, scam red flags
- [x] Vocabulary IT, FR, AR and search keywords

Home:

- [x] Timeline preview and key dates

## Phase 3: Checklists and Garant ✅

- [x] §16 checklists: avant la candidature, candidature, bourse/foyer, visa, arrivée
- [x] Tickable scam red-flags list on Logement
- [x] Progress bars, saved on the device, reset with confirmation, print, text export
- [x] §8.2 guarantor documents by profile: salarié, retraité, commerçant; family up to the 4th degree or recognised institution

## Phase 4: Programmes and Dates limites ✅

- [x] §15 five universities with fee and portal, marked À vérifier; official fee shown beside it when found
- [x] 29 programs researched on official sites (Pavia, Ca' Foscari, Messina, Torino); owner review pending (`docs/TODO-CONTENT.md`)
- [x] Filters, search, sort, favourites, shareable links
- [x] Dated rules from §1 and §9 (30/11/2026, 31/01/2027), labelled 2026/27; university calendars 2027/28; `.ics` export

## Phase 5: Remaining pages ✅

- [x] Budget: editable amounts saved on the device, Pavia and Venezia official estimates, 783,06 €/month comparison (§8.2)
- [x] Lexique: 41 terms ("Lexique rapide" + terms across the guide), search and themes
- [x] FAQ: 14 answers taken from the guide only
- [x] Villes: Ancona and Fermo from official sites (Fermo incomplete)
- [x] À propos: sources, §17 links, verification dates, §18 open points; error contact not set yet

## Phase 6: Polish and launch ✅ (launch waits for the owner)

- [x] Arabic and English bodies for all 31 pages, marked "traduction non relue" until `reviewed: true`
- [x] Responsive and RTL review, axe on translated pages, Lighthouse mobile: Performance 94–99, other categories 100
- [x] robots.txt; sitemap, canonical and hreflang generated once `SITE.url` is set
- [ ] Offline mode: postponed, needs a new dependency (owner decision)
- [x] README with content editing and Cloudflare Pages deployment
- [ ] Owner: choose domain, deploy, publish error-report contact, find Arabic and English reviewers
