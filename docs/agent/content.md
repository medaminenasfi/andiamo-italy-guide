# Content and data

## Locations

- Source guide: `content/source/guide-etudes-italie-tunisie.md` (read by section; `docs/` copy is outdated)
- Pages: `content/{fr,ar,en}/**/*.md`; path = URL; French required
- Compiler: `scripts/build-content.mjs` → `src/generated/` (never edit); types: `src/app/core/models/content.ts`
- Runs before start, build, test, lint. After editing Markdown during `npm start`: `npm run content`
- Data: `data/{checklists,guarantors,programs,deadlines,glossary,costs,universitaly-statuses}.json` → `src/generated/data/`; types in `core/models/`; register new files in `DATA` (compiler), checks in `scripts/content/data.mjs`. `universitaly-statuses`: `label` exactly as Universitaly shows it (Italian, never translated), `tone` draft/waiting/refused/forwarded, `meaning` + `next` in 3 languages
- Labels: `{fr, ar, en}`. Never rename a checklist item id (saved on devices)

## Front matter

- All languages: title, description, period?, where?, cost?, delay?
- French only: order? (position in section), status, lastVerified? (required if official), sources? (`- Label | https url`)
- ar/en without body: French body + notice + noindex
- ar/en with body: "traduction non relue" notice until `reviewed: true`

## Markdown extras

- `{officiel}` `{verifier}` `{temoignage}`: inline badges
- `*term*`: Italian only; `##` and `###` only; no raw HTML; internal links `/path`
- `> [!NOTE|TIP|WARNING|CAUTION] Title`: callout (title required)
- `> [!REDFLAGS]` + plain list: tickable warning signs
- `> [!DOCUMENTS]` + `> - Titre | statut | forme | détail`: document cards

## JSON fields (`?` = optional)

- University (`programs.json`): id, name, city, region, portal, guideFee (§15), fee {amount, academicYear, note, sourceUrl, lastVerified} | null, note
- Program: id, name (official), nameLang, university, degree (bachelor|master), language (it|en|mixed), field, city, access (open|restricted), tests[] (ids in `models/program.ts`, empty = not stated), note, officialUrl, lastVerified, status
- Deadline (`deadlines.json`): id, label, start?, date, kind, academicYear, university?, sourceUrl, lastVerified, status
- Fees and dates live on the university, not the programme. Never rename a programme id (saved as favourite)
- GlossaryEntry: id, term, termLang, arabic?, category, definition {fr, ar, en}, page?
- Costs: monthlyTransfer, cities[{id, city, source, sourceUrl, lastVerified, total, items[{category, min, max, period (month|week), note}]}]
- Dated facts: `academicYear`. Samples: `sample: true`, unverified, "Exemple" badge

## Verification

- ✅ → official; 🔍 → unverified; no mark → testimony. `lastVerified` of ✅ facts: 2026-11-25
- Researched data: official sites only, URL + date, then user review
