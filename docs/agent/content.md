# Content and data

Status: only `content/source/` exists. The rest is the agreed plan (Phases 2–5); update this file once built.

## Locations

- Source guide: `content/source/guide-etudes-italie-tunisie.md` (read by section, not whole)
- Pages: `content/{fr,ar,en}/*.md`
- Data: `data/*.json`: programs, universities, deadlines, checklists, guarantor-profiles, glossary, costs, cities, faq, links
- Gaps: `docs/TODO-CONTENT.md`

## Page front matter

- `title`, `description`, `lastVerified`, `status`, `sources[]`, `reviewed` (false = show "traduction non relue")

## JSON fields (`?` = optional)

- Program: id, university, name, degree (licence|master), language (it|en), field, city, region, applicationFee?, deadlines[{label, date}], testsRequired[], officialUrl, lastVerified, status
- ChecklistItem: id, group, label, details?, required, status
- Deadline: id, label, date, type, sourceUrl?, status
- GlossaryEntry: it, fr, ar, en?, category
- CostEntry: city, category, min, max, currency (EUR), note?, lastVerified
- Dated facts also carry `academicYear`
- Samples: `sample: true` + `status: unverified`, shown with "Exemple" badge

## Verification

- `status`: official | unverified | testimony
- ✅ → official; 🔍 → unverified; no mark → testimony
- `lastVerified` of ✅ facts: 2026-11-25 (official checklist date), not the guide's edit date
- Researched data (programs, cities, costs): official sites only, with URL and date, then user review
- Credit the community guide of section 8.5; omit the link labelled "concurrent"
