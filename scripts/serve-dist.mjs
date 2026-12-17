// Minimal local preview of the static build, with the same 404 behaviour as Cloudflare Pages.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';

const root = join(import.meta.dirname, '../dist/studia-italia/browser');
const port = Number(process.env.PORT ?? 4300);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const isFile = (path) =>
  stat(path).then(
    (info) => info.isFile(),
    () => false,
  );

async function resolve(pathname) {
  const target = normalize(join(root, pathname));
  if (target === root + sep || target.startsWith(root + sep)) {
    for (const candidate of [target, join(target, 'index.html')]) {
      if (await isFile(candidate)) {
        return { file: candidate, status: 200 };
      }
    }
  }
  const language = /^\/(ar|en)(\/|$)/.exec(pathname)?.[1] ?? '';
  return { file: join(root, language, '404.html'), status: 404 };
}

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');
    const { file, status } = await resolve(decodeURIComponent(pathname));
    response.writeHead(status, {
      'Content-Type': types[extname(file)] ?? 'application/octet-stream',
    });
    createReadStream(file).pipe(response);
  } catch {
    response.writeHead(400).end();
  }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
