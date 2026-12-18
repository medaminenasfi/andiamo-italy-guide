# Content and data

## Locations

- Source guide: `content/source/guide-etudes-italie-tunisie.md` (read by section; `docs/` copy is outdated)
- Pages: `content/{fr,ar,en}/**/*.md`; path = URL; French required
- Compiler: `scripts/build-content.mjs` → `src/generated/` (never edit); types: `src/app/core/models/content.ts`
- Runs before start, build, test, lint. After editing Markdown during `npm start`: `npm run content`
- Data (Phases 3–5, not built): `data/*.json`

## Front matter

- All languages: title, description, period?, where?, cost?, delay?
- French only: order? (position in section), status, lastVerified? (required if official), sources? (`- Label | https url`)
- ar/en without body: French body + notice + noindex

## Markdown extras

- `{officiel}` `{verifier}` `{temoignage}`: inline badges
- `*term*`: Italian only; `##` and `###` only; no raw HTML; internal links `/path`
- `> [!NOTE|TIP|WARNING|CAUTION] Title`: callout (title required)
- `> [!DOCUMENTS]` + `> - Titre | statut | forme | détail`: document cards

## JSON fields, planned (`?` = optional)

- Program: id, university, name, degree (licence|master), language (it|en), field, city, region, applicationFee?, deadlines[{label, date}], testsRequired[], officialUrl, lastVerified, status
- ChecklistItem: id, group, label, details?, required, status
- Deadline: id, label, date, type, sourceUrl?, status; GlossaryEntry: it, fr, ar, en?, category
- CostEntry: city, category, min, max, currency (EUR), note?, lastVerified
- Dated facts: `academicYear`. Samples: `sample: true`, unverified, "Exemple" badge

## Verification

- ✅ → official; 🔍 → unverified; no mark → testimony. `lastVerified` of ✅ facts: 2026-11-25
- Researched data: official sites only, URL + date, then user review
