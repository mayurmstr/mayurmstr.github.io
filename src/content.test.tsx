import { existsSync } from 'node:fs';
import { cleanup, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Root } from './Root';
import { caseStudies } from './data/caseStudies';
import { findPage, notFoundPage, pages } from './data/pages';
import { servicePages, servicePath } from './data/servicePages';
import { navItems, resolveSiteUrl } from './data/site';
import { agents, projects } from './data/work';
import { render as renderStatic } from './entry-server';
import { llmsFullTxt, llmsTxt, robotsTxt, sitemapXml } from './seo/files';
import { headTags } from './seo/head';
import { findForbidden } from './test/forbidden';

const SITE = 'https://example.test';

describe.each([...pages, notFoundPage])('$path', (page) => {
  it('never shows employer names, phone numbers, internal figures or a resume', () => {
    const { container } = render(<Root pathname={page.path} />);
    expect(findForbidden(container.innerHTML + headTags(SITE, page))).toEqual([]);
    expect(container.innerHTML).not.toMatch(/tel:|\+91[\s-]?\d/);
    expect(container.querySelector('a[download], a[href$=".pdf"]')).toBeNull();
  });

  it('has one h1, unique ids and images with alt text and dimensions', () => {
    const { container } = render(<Root pathname={page.path} />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const ids = [...container.querySelectorAll('[id]')].map((e) => e.id);
    expect(ids).toEqual([...new Set(ids)]);
    for (const el of container.querySelectorAll('[aria-labelledby]')) {
      for (const id of (el.getAttribute('aria-labelledby') ?? '').split(' ')) {
        expect(ids).toContain(id);
      }
    }
    for (const img of container.querySelectorAll('img')) {
      expect(img.getAttribute('alt')).toBeTruthy();
      expect(img.getAttribute('width')).toBeTruthy();
      expect(existsSync(`public${img.getAttribute('src') ?? ''}`)).toBe(true);
    }
  });

  it('links only to pages and sections that exist', () => {
    const { container } = render(<Root pathname={page.path} />);
    for (const a of container.querySelectorAll('a')) {
      const href = a.getAttribute('href') ?? '';
      if (href.startsWith('#')) expect(document.getElementById(href.slice(1))).not.toBeNull();
      else if (href.startsWith('/')) expect(pages.map((p) => p.path)).toContain(href);
      else expect(href).toMatch(/^(https:\/\/|mailto:mayurmstr@gmail\.com)/);
    }
  });
});

describe('site structure', () => {
  it('links every page from at least one other page', () => {
    const linked = new Set<string>();
    for (const page of pages) {
      const { container } = render(<Root pathname={page.path} />);
      for (const a of container.querySelectorAll('main a[href^="/"], footer a[href^="/"]')) {
        const href = a.getAttribute('href') ?? '';
        if (href !== page.path) linked.add(href);
      }
      cleanup();
    }
    expect([...linked].sort()).toEqual(pages.map((p) => p.path).sort());
  });

  it('has a case study for every project and agent', () => {
    expect(caseStudies.map((c) => c.name).sort()).toEqual(
      [...projects, ...agents].map((p) => p.name).sort(),
    );
  });

  it('marks the current section in the navigation', () => {
    render(<Root pathname="/services/api-testing/" />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    for (const item of navItems) {
      expect(within(nav).getByRole('link', { name: item.label })).toHaveAttribute(
        'href',
        item.path,
      );
    }
    expect(within(nav).getByRole('link', { name: 'Services' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(within(nav).getByRole('link', { name: 'API testing' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('names existing services as related', () => {
    for (const s of servicePages) {
      for (const r of s.related) {
        expect(r).not.toBe(s.slug);
        expect(findPage(servicePath(r)).kind).toBe('service');
      }
    }
  });

  it('finds pages with or without a trailing slash and falls back to 404', () => {
    expect(findPage('/about').path).toBe('/about/');
    expect(findPage('/index.html').path).toBe('/');
    expect(findPage('/nothing/here')).toBe(notFoundPage);
  });

  it('keeps generated text files free of forbidden strings', () => {
    for (const make of [llmsTxt, llmsFullTxt, robotsTxt, sitemapXml]) {
      expect(findForbidden(make(SITE))).toEqual([]);
    }
  });

  it('renders to static HTML for crawlers', () => {
    for (const page of pages) expect(renderStatic(page.path)).toContain('<h1 id="hero-title">');
  });
});

describe('site URL', () => {
  it('defaults to the live domain and strips trailing slashes', () => {
    expect(resolveSiteUrl(undefined)).toBe('https://softwaremistry.in');
    expect(resolveSiteUrl('https://softwaremistry.com/')).toBe('https://softwaremistry.com');
  });
});
