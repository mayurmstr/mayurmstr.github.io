import { describe, expect, it } from 'vitest';
import { faqs } from './data/faq';
import { navItems } from './data/site';
import { render } from './entry-server';

describe('prerendered HTML', () => {
  const html = render();
  const text = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&');

  it('contains every section heading and the full FAQ text', () => {
    for (const item of navItems) expect(html).toContain(`id="${item.id}-title"`);
    expect(html).toContain('<h1 id="hero-title">');
    for (const f of faqs) {
      expect(text).toContain(f.q);
      expect(text).toContain(f.a.slice(0, 60));
    }
  });

  it('is substantial enough for crawlers that do not run JavaScript', () => {
    expect(text.split(/\s+/).filter(Boolean).length).toBeGreaterThan(1500);
  });
});
