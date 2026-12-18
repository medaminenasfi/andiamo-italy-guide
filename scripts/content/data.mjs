/** Checks what types cannot: unique ids (they are saved on devices) and existing pages. */
export function checkChecklists(groups, pages) {
  const seen = new Set();
  for (const { id, page } of groups.flatMap((group) => group.items)) {
    if (seen.has(id)) {
      throw new Error(`data/checklists.json: duplicate item id "${id}"`);
    }
    if (page && !pages.includes(page)) {
      throw new Error(`data/checklists.json: unknown page "${page}" in "${id}"`);
    }
    seen.add(id);
  }
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function checkUnique(file, items) {
  const seen = new Set();
  for (const { id } of items) {
    if (seen.has(id)) {
      throw new Error(`data/${file}.json: duplicate id "${id}"`);
    }
    seen.add(id);
  }
  return seen;
}

function checkUrl(file, id, url) {
  if (!/^https:\/\/[^\s]+$/.test(url)) {
    throw new Error(`data/${file}.json: "${id}" needs an https link, got "${url}"`);
  }
}

function checkDate(file, id, date) {
  // Round trip: Date accepts 30 February and rolls it over to March.
  const parsed = new Date(`${date}T00:00:00Z`);
  if (
    !ISO_DATE.test(date) ||
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`data/${file}.json: invalid date "${date}" in "${id}"`);
  }
}

/** Programmes must point to a known university and to an official page. */
export function checkPrograms({ universities, programs }) {
  const known = checkUnique('programs', universities);
  checkUnique('programs', programs);
  for (const university of universities) {
    checkUrl('programs', university.id, university.portal);
    if (university.fee) {
      checkUrl('programs', university.id, university.fee.sourceUrl);
      checkDate('programs', university.id, university.fee.lastVerified);
    }
  }
  for (const program of programs) {
    if (!known.has(program.university)) {
      throw new Error(
        `data/programs.json: unknown university "${program.university}" in "${program.id}"`,
      );
    }
    checkUrl('programs', program.id, program.officialUrl);
    checkDate('programs', program.id, program.lastVerified);
  }
  return known;
}

/** Dates must be real, periods must not end before they start. */
export function checkDeadlines(deadlines, universities) {
  checkUnique('deadlines', deadlines);
  for (const deadline of deadlines) {
    const { id, start, date, university, academicYear } = deadline;
    checkDate('deadlines', id, date);
    checkDate('deadlines', id, deadline.lastVerified);
    checkUrl('deadlines', id, deadline.sourceUrl);
    if (start !== undefined) {
      checkDate('deadlines', id, start);
      if (start > date) {
        throw new Error(`data/deadlines.json: "${id}" ends before it starts`);
      }
    }
    if (university !== undefined && !universities.has(university)) {
      throw new Error(`data/deadlines.json: unknown university "${university}" in "${id}"`);
    }
    if (!/^\d{4}\/\d{2}$/.test(academicYear)) {
      throw new Error(`data/deadlines.json: "${id}" needs an academic year like 2026/27`);
    }
  }
}

/** Glossary terms link to existing pages. */
export function checkGlossary(entries, pages) {
  checkUnique('glossary', entries);
  for (const { id, page } of entries) {
    if (page && !pages.includes(page)) {
      throw new Error(`data/glossary.json: unknown page "${page}" in "${id}"`);
    }
  }
}

/** Cost ranges need an official source and a sensible range. */
export function checkCosts({ monthlyTransfer, cities }) {
  if (!(monthlyTransfer > 0)) {
    throw new Error('data/costs.json: monthlyTransfer must be positive');
  }
  checkUnique('costs', cities);
  for (const city of cities) {
    checkUrl('costs', city.id, city.sourceUrl);
    checkDate('costs', city.id, city.lastVerified);
    for (const item of city.items) {
      if (!(item.min >= 0 && item.max >= item.min)) {
        throw new Error(`data/costs.json: invalid range for ${item.category} in "${city.id}"`);
      }
    }
  }
}

const TONES = ['draft', 'waiting', 'refused', 'forwarded'];
const VERIFICATION = ['official', 'unverified', 'testimony'];

export function checkUniversitalyStatuses(statuses) {
  checkUnique('universitaly-statuses', statuses);
  for (const { id, tone, status } of statuses) {
    if (!TONES.includes(tone) || !VERIFICATION.includes(status)) {
      throw new Error(`data/universitaly-statuses.json: invalid tone or status in "${id}"`);
    }
  }
}
