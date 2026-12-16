import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { agents, projects } from './data/work';
import { navItems, resolveSiteUrl } from './data/site';
import { llmsFullTxt, llmsTxt, robotsTxt, sitemapXml } from './seo/files';
import { headTags } from './seo/head';
import { findForbidden } from './test/forbidden';

const SITE = 'https://example.test';

describe('content integrity', () => {
  it('never renders employer names, phone numbers, internal figures or a resume link', () => {
    const { container } = render(<App />);
    expect(findForbidden(container.innerHTML)).toEqual([]);
    expect(container.innerHTML).not.toMatch(/tel:|\+91[\s-]?\d/);
  });

  it('keeps generated SEO files and head tags free of forbidden strings', () => {
    for (const text of [
      headTags(SITE),
      llmsTxt(SITE),
      llmsFullTxt(SITE),
      robotsTxt(SITE),
      sitemapXml(SITE),
    ]) {
      expect(findForbidden(text)).toEqual([]);
    }
  });

  it('has exactly one h1 and a labelled section for every nav item', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    for (const item of navItems) {
      expect(within(nav).getByRole('link', { name: item.label })).toHaveAttribute(
        'href',
        `#${item.id}`,
      );
      const section = document.getElementById(item.id);
      expect(section?.tagName).toBe('SECTION');
      expect(section).toHaveAttribute('aria-labelledby', `${item.id}-title`);
    }
  });

  it('offers a pre-filled email enquiry and no downloads', () => {
    const { container } = render(<App />);
    expect(screen.getAllByRole('link', { name: /Discuss your project/ })[0]).toHaveAttribute(
      'href',
      'mailto:mayurmstr@gmail.com?subject=Project%20enquiry',
    );
    expect(container.querySelector('a[download]')).toBeNull();
    expect(container.querySelector('a[href$=".pdf"]')).toBeNull();
  });

  it('shows the four open-source agents, each with a source link and safety note', () => {
    render(<App />);
    for (const a of agents) {
      const card = screen.getByRole('article', { name: a.name });
      expect(card).toHaveTextContent(a.safety);
      expect(card.querySelector(`a[href="${a.repo}"]`)).not.toBeNull();
    }
    expect(agents).toHaveLength(4);
    expect(screen.queryByText('Example design')).toBeNull();
  });

  it('counts every open-source project in the hero', () => {
    render(<App />);
    const label = screen.getByText('open-source projects');
    expect(label.previousElementSibling).toHaveTextContent(String(projects.length + agents.length));
  });

  it('every image has alt text and explicit dimensions', () => {
    const { container } = render(<App />);
    for (const img of container.querySelectorAll('img')) {
      expect(img.getAttribute('alt')).toBeTruthy();
      expect(img.getAttribute('width')).toBeTruthy();
      expect(img.getAttribute('height')).toBeTruthy();
    }
  });
});

describe('site URL', () => {
  it('defaults to the GitHub Pages URL and strips trailing slashes', () => {
    expect(resolveSiteUrl(undefined)).toBe('https://softwaremistry.in');
    expect(resolveSiteUrl('https://softwaremistry.com/')).toBe('https://softwaremistry.com');
  });
});
