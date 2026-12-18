# Content to complete or verify

## Decisions needed

- [ ] Public site URL (`SITE.url`): needed for canonical, hreflang and sitemap
- [ ] Public contact for error reports (email or GitHub issues)
- [ ] Reviewers for the Arabic and English text
- [ ] Final site name: StudiaItalia is a placeholder, the repository is named "andiamo"

## To verify (from section 18 of the source guide)

- [ ] 2027/28 rules: every 2026/27 amount, date and document
- [ ] Almaviva fees (68,300 DT + 168 DT) and official payment details
- [ ] Is the CISIA online test enough for the visa, or is a B2 certificate required?
- [ ] Where to get the socio-economic certificate
- [ ] Minimum ITA L2 score per university
- [ ] Universities where Licence applications go directly through Universitaly
- [ ] DoV document list and CIMEA alternative
- [ ] Documents required for a Master
- [ ] Permesso di soggiorno fees and SSN cost
- [ ] Legal working hours for non-EU students
- [ ] Scholarship documents and deadlines per region
- [ ] Sessions and fees of the universities in section 15

## Inconsistencies in the source guide

- [ ] 783,06 € × 13 = 10 179,78 €, but the official minimum is stated as 10 179,85 €
- [ ] Which documents need translation and apostille: the official list says all, some guides disagree

## Phase 4 research (read on official sites on 2026-12-18, to review)

- [ ] Review the 29 programmes in `data/programs.json` (Pavia 8, Ca' Foscari 8, Messina 8, Torino 5) against their official pages
- [ ] Milano-Bicocca: apply.unimib.it shows no programme list to automated reading; add programmes by hand
- [ ] Torino: access type (open or limited) and non-EU quotas not stated on the course pages; fee is 70 € (guide said 60 €)
- [ ] Pavia fee: only 35 € for the Artificial Intelligence bachelor; no university-wide amount found
- [ ] Pavia 3rd window (12–22/03/2027): the calendar says EU and non-EU living in Italy, the Computer Engineering page says non-EU abroad only if places remain; not added
- [ ] Pavia Artificial Intelligence: SAT 979/1600 and the April–May window, year not printed on bai.unipv.it (looks like 2026/27)
- [ ] Ca' Foscari 2027/28: only opening dates found (17/12/2026 master, 04/02/2027 licence); round deadlines are in a Google Drive file linked from apply.unive.it
- [ ] Ca' Foscari Data Analytics for Business and Society: the programme page says interview, the fee page lists an entry test for visa applicants
- [ ] Messina: fee 40 € for 2027/28 replaces the guide's 30 €; check the admission-by-country PDF for Tunisian documents
- [ ] Admission tests marked "Non précisé" on 2 programmes (pv-ai-science-technology, to-global-law): read the linked course pages
- [ ] Arabic and English labels in `data/programs.json` and `data/deadlines.json`

## Phase 5 research (2026-12-18, to review)

- [ ] Budget: Messina and Ancona (univpm.it unreachable) have no official cost figures; ERDIS canteen and residence prices are in PDFs not read
- [ ] SSN 700 €/year comes from Ca' Foscari's page, not a ministry or region source
- [ ] Ancona: UNIVPM international office, Agenzia delle Entrate office address, Conerobus student pass price
- [ ] Fermo: universities present, ERDIS residence, bus operator, nearest station, Agenzia delle Entrate office
- [ ] Glossary definitions in Arabic and English (`data/glossary.json`), unreviewed
- [ ] All Arabic and English page bodies (`content/ar`, `content/en`): drafts, add `reviewed: true` after a native reader checks each one
- [ ] Sources labels stay in French on Arabic and English pages (front matter is French only)

## Universitaly statuses (owner's 2026/27 screenshot, 2026-12-18)

- [ ] Statuses seen: Iniziata, Inviata all'Istituzione, Rifiutata dall'Istituzione, Inoltrata all'Ambasciata (`data/universitaly-statuses.json`); other statuses may exist
- [ ] After a refusal, a new pre-enrolment for another university was possible: one case only

## Missing from the source guide

- [ ] SIM cards and local transport
- [ ] Cost of the DoV and of the language tests

## Written for the site, to review

- [ ] Housing vocabulary in Logement (Italian, French, Arabic): general vocabulary, not in the source guide
- [ ] Order of "Votre première semaine": only the 8-day rule is official, the order is our advice
- [ ] Guarantor documents grouped by situation in "Dossier de visa" and "Garant": the source gives one indicative list
- [ ] Arabic and English labels of the checklists and guarantor documents (`data/`)
- [ ] Scam sign "acompte avant la visite": derived from the guide's advice, not listed as a sign
