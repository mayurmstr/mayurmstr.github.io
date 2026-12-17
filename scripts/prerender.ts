/**
 * Prerender: writes one HTML file for every page (src/data/pages.ts) with the server-rendered app
 * in place of <!--app-html-->, so that search engines and AI crawlers that do not run JavaScript
 * see the full page. The client hydrates the same markup (src/main.tsx).
 *
 * Runs after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';
import { notFoundPage, pages } from '../src/data/pages.ts';
import { resolveSiteUrl } from '../src/data/site.ts';
import { headTags } from '../src/seo/head.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const serverEntry = resolve(root, 'dist-ssr/entry-server.js');
const siteUrl = resolveSiteUrl(loadEnv('production', root, 'VITE_').VITE_SITE_URL);

const { render } = (await import(pathToFileURL(serverEntry).href)) as {
  render: (pathname?: string) => string;
};
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const homeHead = headTags(siteUrl);
if (!template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html has no <!--app-html--> marker; was it already prerendered?');
}
if (!template.includes(homeHead)) {
  throw new Error('dist/index.html does not contain the generated head tags');
}

for (const page of [...pages, notFoundPage]) {
  const { path } = page;
  const head = headTags(siteUrl, page);
  const appHtml = render(path);
  // Replacer functions, so "$" in the content is never read as a replacement pattern.
  const html = template.replace(homeHead, () => head).replace('<!--app-html-->', () => appHtml);
  const file = resolve(dist, `.${path}`, path.endsWith('/') ? 'index.html' : '');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  const words = appHtml
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  console.log(`Prerendered ${path} (${(appHtml.length / 1024).toFixed(1)} kB, ~${words} words)`);
}
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });
