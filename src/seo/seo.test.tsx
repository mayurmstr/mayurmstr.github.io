import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { notFoundPage, pages, type Page } from '../data/pages';
import { Root } from '../Root';
import { llmsFullTxt, llmsTxt, robotsTxt, sitemapXml } from './files';
import { headTags } from './head';

const SITE = 'https://example.test';
type Node = Record<string, unknown> & { '@type': string };

function graphOf(page: Page): Node[] {
  const json = /ld\+json">([\s\S]*?)<\/script>/.exec(headTags(SITE, page))?.[1];
  if (!json) throw new Error(`no JSON-LD for ${page.path}`);
  return (JSON.parse(json) as { '@graph': Node[] })['@graph'];
}

const EXPECTED: Record<Page['kind'], string[]> = {
  home: ['ProfessionalService', 'Person', 'WebSite'],
  services: ['BreadcrumbList'],
  service: ['Service', 'FAQPage', 'BreadcrumbList'],
  work: ['BreadcrumbList'],
  case: ['SoftwareSourceCode', 'BreadcrumbList'],
  insights: ['BreadcrumbList'],
  article: ['BlogPosting', 'BreadcrumbList'],
  about: ['AboutPage', 'ProfessionalService', 'Person', 'BreadcrumbList'],
  contact: ['ContactPage', 'ProfessionalService', 'FAQPage', 'BreadcrumbList'],
  privacy: ['BreadcrumbList'],
  '404': [],
};

describe.each(pages)('head of $path', (page) => {
  it('has a title and description that fit in search results', () => {
    expect(page.title.length).toBeLessThanOrEqual(60);
    expect(page.description.length).toBeGreaterThan(90);
    expect(page.description.length).toBeLessThanOrEqual(160);
  });

  it('uses its own address for canonical and Open Graph', () => {
    const head = headTags(SITE, page);
    expect(head).toContain(`<link rel="canonical" href="${SITE}${page.path}" />`);
    expect(head).toContain(`<meta property="og:url" content="${SITE}${page.path}" />`);
    expect(sitemapXml(SITE)).toContain(`<loc>${SITE}${page.path}</loc>`);
  });

  it('has the right structured data, with an FAQ that matches the page', () => {
    const graph = graphOf(page);
    expect(graph.map((n) => n['@type'])).toEqual(EXPECTED[page.kind]);
    const { container } = render(<Root pathname={page.path} />);
    const visible = [...container.querySelectorAll('details')].map((d) => ({
      '@type': 'Question',
      name: d.querySelector('summary')?.textContent,
      acceptedAnswer: { '@type': 'Answer', text: d.querySelector('p')?.textContent },
    }));
    const faq = graph.find((n) => n['@type'] === 'FAQPage');
    expect(faq?.mainEntity ?? []).toEqual(visible);
  });
});

describe('search files', () => {
  it('uses a different title and description on every page', () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
  });

  it('keeps the 404 page out of search', () => {
    expect(headTags(SITE, notFoundPage)).toContain('content="noindex"');
    expect(sitemapXml(SITE)).not.toContain('404');
  });

  it('allows AI crawlers explicitly', () => {
    const robots = robotsTxt(SITE);
    for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot']) {
      expect(robots).toMatch(new RegExp(`User-agent: ${bot}\\nAllow: /`));
    }
    expect(robots).not.toMatch(/Disallow/);
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });

  it('lists every service, case study and article in llms.txt and llms-full.txt', () => {
    expect(llmsTxt(SITE).startsWith('# Software Mistry\n\n> ')).toBe(true);
    for (const p of pages.filter((x) => ['service', 'case', 'article'].includes(x.kind))) {
      expect(llmsTxt(SITE)).toContain(`${SITE}${p.path}`);
      expect(llmsFullTxt(SITE)).toContain(`${SITE}${p.path}`);
    }
  });
});
