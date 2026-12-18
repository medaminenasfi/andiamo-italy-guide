// Static hosts serve the nearest 404.html for unknown URLs: publish one per language.
// Also writes robots.txt, and sitemap.xml once SITE.url is set.
import { copyFile, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { SITE } from '../src/app/core/config/site.config.ts';

const root = join(import.meta.dirname, '../dist/studia-italia/browser');

for (const language of ['', 'ar', 'en']) {
  await copyFile(join(root, language, '404/index.html'), join(root, language, '404.html'));
}
// Client-side fallback shell: unused, every route is prerendered.
await rm(join(root, 'index.csr.html'), { force: true });

/** URL paths of prerendered pages that search engines may index. */
async function indexablePaths() {
  const entries = await readdir(root, { recursive: true });
  const pages = entries.filter((entry) => entry.endsWith(`index.html`));
  const paths = [];
  for (const page of pages) {
    const html = await readFile(join(root, page), 'utf8');
    if (html.includes('content="noindex"')) {
      continue;
    }
    const folder = relative(root, join(root, page, '..'))
      .split(sep)
      .join('/');
    paths.push(folder ? `/${folder}` : '/');
  }
  return paths.sort();
}

const lines = ['User-agent: *', 'Allow: /'];
if (SITE.url) {
  const urls = (await indexablePaths())
    .map((path) => `  <url><loc>${SITE.url}${path}</loc></url>`)
    .join('\n');
  await writeFile(
    join(root, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  lines.push('', `Sitemap: ${SITE.url}/sitemap.xml`);
}
await writeFile(join(root, 'robots.txt'), `${lines.join('\n')}\n`);
console.log(
  `404.html and robots.txt published${SITE.url ? ', with sitemap.xml' : '; sitemap.xml waits for SITE.url'}`,
);
