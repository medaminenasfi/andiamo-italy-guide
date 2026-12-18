// Builds one typed page from its Markdown file, with French as fallback for the body.
import { SITE } from '../../src/app/core/config/site.config.ts';
import { parseFrontMatter } from './front-matter.mjs';
import { createMarkdown } from './markdown.mjs';
import { frenchTypography } from './typography.mjs';

const STATUSES = ['official', 'unverified', 'testimony'];
const FACTS = ['period', 'where', 'cost', 'delay'];

function read(text, language) {
  const normalized = text.replace(/\r\n/g, '\n');
  if (language !== 'fr') {
    return parseFrontMatter(normalized);
  }
  const { data, body } = parseFrontMatter(normalized);
  const polish = (value) => (Array.isArray(value) ? value : frenchTypography(value));
  return {
    data: Object.fromEntries(Object.entries(data).map(([key, value]) => [key, polish(value)])),
    body: frenchTypography(body),
  };
}

/**
 * @param path page path, e.g. `parcours/dossier-visa`
 * @param texts file content per language; French is required
 * @param badges badge labels per language, with a `{{year}}` placeholder
 */
export function buildPage(path, language, texts, badges) {
  const french = read(texts.fr, 'fr');
  const own = texts[language] ? read(texts[language], language) : french;
  const bodyLanguage = own.body ? language : 'fr';
  // Languages with their own body: the page's real translations, for hreflang links.
  const languages = Object.keys(texts).filter(
    (code) => code === 'fr' || (texts[code] && read(texts[code], code).body),
  );
  const markdownFor = (code) =>
    createMarkdown(
      Object.fromEntries(
        Object.entries(badges[code]).map(([status, label]) => [
          status,
          label.replace('{{year}}', SITE.rulesYear),
        ]),
      ),
    );

  const { title, description } = own.data;
  const { status, lastVerified = null, sources = [], order } = french.data;
  if (!title || !description) {
    throw new Error('title and description are required');
  }
  if (!STATUSES.includes(status)) {
    throw new Error(`status must be one of ${STATUSES.join(', ')}`);
  }
  if (status === 'official' && !/^\d{4}-\d{2}-\d{2}$/.test(lastVerified ?? '')) {
    throw new Error('official pages need a lastVerified date (YYYY-MM-DD)');
  }
  if (sources.some(([, url]) => !url?.startsWith('https://'))) {
    throw new Error('each source needs a label and an https URL');
  }

  const facts = own.body ? own.data : { ...french.data, ...own.data };
  const { inline } = markdownFor(own === french ? 'fr' : language);
  return {
    order: order ? Number(order) : null,
    page: {
      path,
      title,
      description,
      status,
      // Summaries are plain text: badges only appear on the page itself.
      period: (facts.period ?? '').replace(/\s*\{\w+\}/g, ''),
      bodyLanguage,
      languages,
      // Arabic and English bodies are drafts until a reader sets `reviewed: true`.
      reviewed: bodyLanguage === 'fr' || own.data.reviewed === 'true',
      lastVerified,
      facts: FACTS.filter((kind) => facts[kind]).map((kind) => ({
        kind,
        html: inline(facts[kind]),
      })),
      sources: sources.map(([label, url]) => ({ label, url })),
      blocks: markdownFor(bodyLanguage).toBlocks(own.body || french.body),
    },
  };
}
