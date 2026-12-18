import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  checkChecklists,
  checkCosts,
  checkDeadlines,
  checkGlossary,
  checkUniversitalyStatuses,
  checkPrograms,
} from './data.mjs';
import { parseFrontMatter } from './front-matter.mjs';
import { createMarkdown } from './markdown.mjs';
import { buildPage } from './page.mjs';
import { frenchTypography, slugify } from './typography.mjs';

const labels = { official: 'Officiel {{year}}', unverified: 'À vérifier', testimony: 'Témoignage' };
const badges = { fr: labels, ar: labels, en: labels };
const { toBlocks } = createMarkdown(labels);

const page = (head, body = '') => `---\ntitle: T\ndescription: D\n${head}\n---\n${body}`;

test('front matter reads values and lists', () => {
  const { data, body } = parseFrontMatter(
    '---\ntitle: A: b\nsources:\n- X | https://x.it\n---\nHi',
  );
  assert.deepEqual(data, { title: 'A: b', sources: [['X', 'https://x.it']] });
  assert.equal(body, 'Hi');
});

test('French typography adds apostrophes and no-break spaces', () => {
  assert.equal(frenchTypography("l'argent : 10 179,85 €"), 'l’argent\u00a0: 10\u00a0179,85\u00a0€');
  assert.equal(slugify('À l’arrivée : 8 jours'), 'a-l-arrivee-8-jours');
});

test('Markdown becomes typed blocks', () => {
  const blocks = toBlocks(
    '## Titre\n\nUn *termine* {verifier}\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n> [!WARNING] Stop\n> Texte\n\n> [!DOCUMENTS]\n> - Photo | officiel | 1 copie | ICAO',
  );
  assert.deepEqual(
    blocks.map((block) => block.type),
    ['heading', 'html', 'table', 'callout', 'documents'],
  );
  assert.match(blocks[1].html, /<em lang="it">termine<\/em> <span class="badge badge-unverified">/);
  assert.equal(blocks[3].kind, 'warning');
  assert.deepEqual(blocks[4].items[0], {
    title: 'Photo',
    status: 'official',
    form: '1 copie',
    html: 'ICAO',
  });
});

test('raw HTML, unknown callouts and malformed documents are rejected', () => {
  assert.throws(() => toBlocks('<script>x</script>'), /raw HTML/);
  assert.throws(() => toBlocks('> citation'), /callout/);
  assert.throws(() => toBlocks('> [!DOCUMENTS]\n> - Photo | peut-être | | x'), /document must be/);
});

test('an untranslated body falls back to French, with translated titles', () => {
  const fr = page('status: testimony\nperiod: Printemps', 'Corps');
  const en = page('period: Spring');
  const { page: built } = buildPage('x', 'en', { fr, en }, badges);
  assert.equal(built.bodyLanguage, 'fr');
  assert.equal(built.period, 'Spring');
  assert.equal(built.blocks[0].html, '<p>Corps</p>\n');
});

test('a translated body is a draft until it is marked reviewed', () => {
  const fr = page('status: testimony', 'Corps');
  const draft = buildPage('x', 'en', { fr, en: page('', 'Body') }, badges).page;
  const checked = buildPage('x', 'en', { fr, en: page('reviewed: true', 'Body') }, badges).page;
  assert.equal(draft.bodyLanguage, 'en');
  assert.equal(draft.reviewed, false);
  assert.deepEqual(draft.languages, ['fr', 'en']);
  assert.equal(checked.reviewed, true);
  assert.equal(buildPage('x', 'fr', { fr }, badges).page.reviewed, true);
});

test('official pages must carry a verification date, sources an https URL', () => {
  assert.throws(
    () => buildPage('x', 'fr', { fr: page('status: official') }, badges),
    /lastVerified/,
  );
  const insecure = page('status: testimony\nsources:\n- X | http://x.it');
  assert.throws(() => buildPage('x', 'fr', { fr: insecure }, badges), /https/);
});

test('red flags become plain tickable items', () => {
  assert.deepEqual(toBlocks('> [!REDFLAGS]\n> - Prix trop bas\n> - **Pas** de visite'), [
    { type: 'redFlags', items: ['Prix trop bas', '<strong>Pas</strong> de visite'] },
  ]);
});

test('checklists reject duplicate ids and unknown pages', () => {
  const groups = (...items) => [{ items }];
  assert.doesNotThrow(() => checkChecklists(groups({ id: 'a', page: 'x' }, { id: 'b' }), ['x']));
  assert.throws(() => checkChecklists(groups({ id: 'a' }, { id: 'a' }), []), /duplicate/);
  assert.throws(() => checkChecklists(groups({ id: 'a', page: 'y' }), ['x']), /unknown page/);
});

test('programme data must point to known universities and https pages', () => {
  const university = { id: 'pv', portal: 'https://apply.unipv.eu', fee: null };
  const program = {
    id: 'ai',
    university: 'pv',
    officialUrl: 'https://x.it',
    lastVerified: '2026-12-18',
  };
  assert.deepEqual([...checkPrograms({ universities: [university], programs: [program] })], ['pv']);
  assert.throws(
    () =>
      checkPrograms({ universities: [university], programs: [{ ...program, university: 'to' }] }),
    /unknown university "to"/,
  );
  assert.throws(
    () =>
      checkPrograms({
        universities: [university],
        programs: [{ ...program, officialUrl: 'http://x.it' }],
      }),
    /https link/,
  );
  assert.throws(
    () => checkPrograms({ universities: [university], programs: [program, program] }),
    /duplicate id "ai"/,
  );
});

test('deadlines need real dates, an academic year and a known university', () => {
  const deadline = {
    id: 'call',
    date: '2027-03-19',
    start: '2027-02-02',
    academicYear: '2027/28',
    university: 'me',
    sourceUrl: 'https://x.it',
    lastVerified: '2026-12-18',
  };
  const known = new Set(['me']);
  assert.doesNotThrow(() => checkDeadlines([deadline], known));
  assert.throws(() => checkDeadlines([{ ...deadline, date: '2027-02-30' }], known), /invalid date/);
  assert.throws(() => checkDeadlines([{ ...deadline, start: '2027-04-01' }], known), /ends before/);
  assert.throws(
    () => checkDeadlines([{ ...deadline, university: 'to' }], known),
    /unknown university/,
  );
  assert.throws(
    () => checkDeadlines([{ ...deadline, academicYear: '2027' }], known),
    /academic year/,
  );
});

test('glossary links and cost ranges are checked', () => {
  assert.doesNotThrow(() => checkGlossary([{ id: 'a', page: 'logement' }], ['logement']));
  assert.throws(() => checkGlossary([{ id: 'a', page: 'nope' }], ['logement']), /unknown page/);
  const city = { id: 'pv', sourceUrl: 'https://x.it', lastVerified: '2026-12-18', items: [] };
  assert.doesNotThrow(() => checkCosts({ monthlyTransfer: 783.06, cities: [city] }));
  assert.throws(
    () =>
      checkCosts({
        monthlyTransfer: 783.06,
        cities: [{ ...city, items: [{ category: 'food', min: 9, max: 1 }] }],
      }),
    /invalid range/,
  );
});

test('Universitaly statuses need unique ids and known tones', () => {
  const status = { id: 'a', tone: 'waiting', status: 'testimony' };
  assert.doesNotThrow(() => checkUniversitalyStatuses([status]));
  assert.throws(() => checkUniversitalyStatuses([status, status]), /duplicate/);
  assert.throws(
    () => checkUniversitalyStatuses([{ ...status, tone: 'lost' }]),
    /invalid tone or status/,
  );
});
