// Static hosts serve the nearest 404.html for unknown URLs: publish one per language.
import { copyFile, rm } from 'node:fs/promises';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../dist/studia-italia/browser');

for (const language of ['', 'ar', 'en']) {
  await copyFile(join(root, language, '404/index.html'), join(root, language, '404.html'));
}
// Client-side fallback shell: unused, every route is prerendered.
await rm(join(root, 'index.csr.html'), { force: true });
console.log('404.html published for fr, ar, en');
