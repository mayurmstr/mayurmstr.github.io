import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { faqs } from '../data/faq';
import { services } from '../data/services';
import { Faq } from '../sections/Faq';
import { llmsTxt, robotsTxt, sitemapXml } from './files';
import { headTags } from './head';
import type { structuredData } from './structuredData';

const SITE = 'https://example.test';

function jsonLdFromHead() {
  const match = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(headTags(SITE));
  if (!match?.[1]) throw new Error('no JSON-LD in head');
  return JSON.parse(match[1]) as ReturnType<typeof structuredData>;
}

type Node = Record<string, unknown> & { '@type': string };
const byType = (graph: Node[], type: string) => graph.find((n) => n['@type'] === type);

describe('structured data', () => {
  it('parses and contains the business, founder, website and FAQ', () => {
    const data = jsonLdFromHead();
    const graph = data['@graph'] as Node[];
    expect(data['@context']).toBe('https://schema.org');
    expect(graph.map((n) => n['@type']).sort()).toEqual(
      ['FAQPage', 'ItemList', 'Person', 'ProfessionalService', 'WebSite'].sort(),
    );
    const list = graph.find((n) => n['@type'] === 'ItemList') as unknown as {
      itemListElement: { item: { '@type': string; codeRepository: string } }[];
    };
    expect(list.itemListElement).toHaveLength(4);
    for (const { item } of list.itemListElement) {
      expect(item['@type']).toBe('SoftwareSourceCode');
      expect(item.codeRepository).toMatch(/^https:\/\/github\.com\/mayurmstr\//);
    }
    const business = byType(graph, 'ProfessionalService') as unknown as {
      name: string;
      areaServed: string;
      hasOfferCatalog: { itemListElement: { itemOffered: { name: string } }[] };
      founder: { '@id': string };
    };
    expect(business.name).toBe('Software Mistry');
    expect(business.areaServed).toBe('Worldwide');
    expect(business.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual(
      services.map((s) => s.title),
    );
    const person = byType(graph, 'Person') as unknown as { '@id': string; name: string };
    expect(person.name).toBe('Mayur Mistry');
    expect(business.founder['@id']).toBe(person['@id']);
  });

  it('FAQPage JSON-LD matches the visible FAQ exactly', () => {
    const graph = jsonLdFromHead()['@graph'] as Node[];
    const faqPage = byType(graph, 'FAQPage') as unknown as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    const { container } = render(<Faq />);
    const visible = [...container.querySelectorAll('details')].map((d) => ({
      q: d.querySelector('summary')?.textContent?.trim(),
      a: d.querySelector('p')?.textContent?.trim(),
    }));
    expect(visible).toHaveLength(faqs.length);
    expect(faqPage.mainEntity.map((e) => ({ q: e.name, a: e.acceptedAnswer.text }))).toEqual(
      visible,
    );
  });

  it('uses the configured site URL for canonical, Open Graph and sitemap', () => {
    const head = headTags(SITE);
    expect(head).toContain(`<link rel="canonical" href="${SITE}/" />`);
    expect(head).toContain(`content="${SITE}/og.png"`);
    expect(sitemapXml(SITE)).toContain(`<loc>${SITE}/</loc>`);
    expect(robotsTxt(SITE)).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });

  it('allows AI crawlers explicitly', () => {
    const robots = robotsTxt(SITE);
    for (const bot of [
      'GPTBot',
      'OAI-SearchBot',
      'ClaudeBot',
      'Claude-SearchBot',
      'PerplexityBot',
    ]) {
      expect(robots).toMatch(new RegExp(`User-agent: ${bot}\\nAllow: /`));
    }
    expect(robots).not.toMatch(/Disallow/);
  });

  it('writes llms.txt in llmstxt.org shape', () => {
    const text = llmsTxt(SITE);
    expect(text.startsWith('# Software Mistry\n\n> ')).toBe(true);
    for (const h of ['## Services', '## Selected work', '## About', '## Contact']) {
      expect(text).toContain(h);
    }
  });
});
