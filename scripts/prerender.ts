/**
 * Prerender: replaces <!--app-html--> in dist/index.html with the server-rendered app so that
 * search engines and AI crawlers that do not run JavaScript see the full page. The client
 * hydrates the same markup (src/main.tsx).
 *
 * Runs after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const indexPath = resolve(root, 'dist/index.html');
const serverEntry = resolve(root, 'dist-ssr/entry-server.js');

const { render } = (await import(pathToFileURL(serverEntry).href)) as { render: () => string };
const template = await readFile(indexPath, 'utf8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html has no <!--app-html--> marker; was it already prerendered?');
}
const appHtml = render();
await writeFile(indexPath, template.replace('<!--app-html-->', appHtml));
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });

const words = appHtml
  .replace(/<[^>]+>/g, ' ')
  .split(/\s+/)
  .filter(Boolean).length;
console.log(
  `Prerendered dist/index.html (${(appHtml.length / 1024).toFixed(1)} kB, ~${words} words)`,
);
