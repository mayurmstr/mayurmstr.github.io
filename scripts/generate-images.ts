/**
 * Generates the Open Graph image and favicons into public/ with Playwright.
 * The logo mark has ONE source: public/logo-mark.svg (also inlined by src/components/Logo.tsx).
 * Replace that file and run `npm run images` to refresh favicon.svg, the PNG favicons and og.png.
 */
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.ts';

const pub = resolve(dirname(fileURLToPath(import.meta.url)), '../public');
const mark = readFileSync(resolve(pub, 'logo-mark.svg'), 'utf8')
  .replace(/<\?xml[^>]*>/, '')
  .trim();
const FONT = `Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif`;
const NAVY = '#0b1b3a';
const LIME = '#c6f24e';

// Favicon: the mark, scaled into the middle of a navy rounded square.
const viewBox = /viewBox="([^"]+)"/.exec(mark)?.[1] ?? '0 0 10 10';
const markBody = mark.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${NAVY}"/>
  <svg x="14" y="14" width="36" height="36" viewBox="${viewBox}">${markBody}</svg>
</svg>
`;
writeFileSync(resolve(pub, 'favicon.svg'), faviconSvg);

const markImg = (height: number) =>
  `<img alt="" src="data:image/svg+xml;base64,${Buffer.from(mark).toString('base64')}" style="height:${height}px;width:auto;display:block">`;

const og = `<!doctype html><html><body style="margin:0">
<div style="position:relative;overflow:hidden;width:1200px;height:630px;box-sizing:border-box;
  padding:72px 88px;background:${NAVY};font-family:${FONT};color:#fff;display:flex;
  flex-direction:column;justify-content:space-between">
  <div style="position:absolute;right:-170px;top:-230px;width:600px;height:600px;border-radius:50%;
    border:88px solid rgba(198,242,78,.09)"></div>
  <div style="position:relative;display:flex;align-items:center;gap:14px;font-size:30px;
    font-weight:800;letter-spacing:-0.02em">${markImg(44)}${site.brand}</div>
  <div style="position:relative">
    <div style="font-size:84px;line-height:0.98;font-weight:800;letter-spacing:-0.045em;max-width:1000px">
      Software, built end to end — <span style="color:${LIME}">and proven to work.</span></div>
    <div style="margin-top:30px;font-size:27px;color:#c9d2e3">
      Product engineering · Test automation · AI agents · AI evaluation</div>
  </div>
  <div style="position:relative;display:flex;justify-content:space-between;align-items:center;
    padding-top:24px;border-top:1px solid rgba(255,255,255,.14);font-size:22px;color:#9fb0cc">
    <span>${site.founder} · ${site.locality}, ${site.countryName} · Working worldwide</span>
    <span style="background:${LIME};color:${NAVY};font-weight:700;padding:10px 22px;
      border-radius:999px">Discuss your project</span>
  </div>
</div></body></html>`;

const icon = (size: number) => `<!doctype html><html><body style="margin:0;background:transparent">
<img alt="" src="data:image/svg+xml;base64,${Buffer.from(faviconSvg).toString('base64')}"
  style="display:block;width:${size}px;height:${size}px"></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(og);
await page.screenshot({ path: resolve(pub, 'og.png') });
for (const [file, size] of [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['favicon-512.png', 512],
] as const) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(icon(size));
  await page.screenshot({ path: resolve(pub, file), omitBackground: true });
}
await browser.close();
console.log('Wrote public/favicon.svg, favicon PNGs and og.png from public/logo-mark.svg');
