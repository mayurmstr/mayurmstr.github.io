import { homePage, type Page } from '../data/pages.ts';
import { site } from '../data/site.ts';
import { structuredData } from './structuredData.ts';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Everything SEO-related in <head>, generated from one source so URLs never drift. */
export function headTags(siteUrl: string, page: Page = homePage): string {
  const url = `${siteUrl}${page.path}`;
  const { title, description } = page;
  if (page.kind === '404') {
    return [`<title>${esc(title)}</title>`, `<meta name="robots" content="noindex" />`].join(
      '\n    ',
    );
  }
  const og = `${siteUrl}${site.ogImage}`;
  // Escape "<" so the JSON can never close the script element early.
  const jsonLd = JSON.stringify(structuredData(siteUrl, page)).replace(/</g, '\\u003c');
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta name="author" content="${esc(site.founder)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${page.kind === 'article' ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${esc(site.brand)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${site.brand}: ${site.tagline}`)}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${og}" />`,
    `<link rel="alternate" type="text/plain" title="llms.txt" href="${siteUrl}/llms.txt" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}
