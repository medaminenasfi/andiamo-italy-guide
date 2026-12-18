import assert from 'node:assert/strict';
import { test } from 'node:test';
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

test('official pages must carry a verification date, sources an https URL', () => {
  assert.throws(
    () => buildPage('x', 'fr', { fr: page('status: official') }, badges),
    /lastVerified/,
  );
  const insecure = page('status: testimony\nsources:\n- X | http://x.it');
  assert.throws(() => buildPage('x', 'fr', { fr: insecure }, badges), /https/);
});
