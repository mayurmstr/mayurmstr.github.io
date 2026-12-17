import { articlePath, articles, type Article } from './articles.ts';
import { casePath, caseStudies, type CaseStudy } from './caseStudies.ts';
import { servicePages, servicePath, type ServicePage } from './servicePages.ts';
import { site } from './site.ts';

interface Meta {
  path: string;
  /** Short name for breadcrumbs. */
  name: string;
  title: string;
  description: string;
  /** Path of the parent page, for breadcrumbs. */
  parent?: string;
}

/** Every page of the site. Routing, <head>, sitemap and breadcrumbs all read this list. */
export type Page = Meta &
  (
    | {
        kind: 'home' | 'services' | 'work' | 'insights' | 'about' | 'contact' | 'privacy' | '404';
      }
    | { kind: 'service'; service: ServicePage }
    | { kind: 'case'; study: CaseStudy }
    | { kind: 'article'; article: Article }
  );

export const homePage: Page = {
  kind: 'home',
  path: '/',
  name: 'Home',
  title: site.title,
  description: site.description,
};

export const pages: Page[] = [
  homePage,
  {
    kind: 'services',
    path: '/services/',
    name: 'Services',
    title: 'Software, AI Agents & Testing Services | Software Mistry',
    description:
      'We build software and AI agents, automate web, mobile and API testing, and test, validate, secure and monitor AI. Fixed-scope projects or ongoing support.',
  },
  ...servicePages.map((service): Page => ({
    kind: 'service',
    path: servicePath(service.slug),
    name: service.name,
    title: service.title,
    description: service.description,
    parent: '/services/',
    service,
  })),
  {
    kind: 'work',
    path: '/work/',
    name: 'Work',
    title: 'Our Work: Case Studies & Open Source | Software Mistry',
    description:
      'Case studies of the AI agents and test frameworks we have built and published as open source, with source code, test results and live reports you can check.',
  },
  ...caseStudies.map((study): Page => ({
    kind: 'case',
    path: casePath(study.slug),
    name: study.name,
    title: study.title,
    description: study.description,
    parent: '/work/',
    study,
  })),
  {
    kind: 'insights',
    path: '/insights/',
    name: 'Insights',
    title: 'Insights on Testing & AI Agents | Software Mistry',
    description:
      'Practical articles from Software Mistry on Playwright test automation, AI agents you can trust, testing LLM features and AI trends for business.',
  },
  ...articles.map((article): Page => ({
    kind: 'article',
    path: articlePath(article.slug),
    name: article.headline,
    title: article.title,
    description: article.description,
    parent: '/insights/',
    article,
  })),
  {
    kind: 'about',
    path: '/about/',
    name: 'About',
    title: 'About Us | Software Mistry, Pune, India',
    description:
      'Software Mistry is a founder-led software company in Pune, India, led by Mayur Mistry, a software and test architect with 15 years of experience.',
  },
  {
    kind: 'contact',
    path: '/contact/',
    name: 'Contact',
    title: 'Contact Software Mistry | Start a Project',
    description:
      'Tell us what you want to build, test or fix. Email Software Mistry in Pune, India to arrange a discovery call. We work remotely with teams worldwide.',
  },
  {
    kind: 'privacy',
    path: '/privacy/',
    name: 'Privacy policy',
    title: 'Privacy Policy | Software Mistry',
    description:
      'How Software Mistry handles personal details: no tracking, no analytics and no advertising on this website, and what happens when you email us.',
  },
];

export const notFoundPage: Page = {
  kind: '404',
  path: '/404.html',
  name: 'Page not found',
  title: 'Page Not Found | Software Mistry',
  description: 'This page does not exist. Find our services, work and contact details instead.',
};

export function findPage(pathname: string): Page {
  const path = pathname.replace(/index\.html$/, '').replace(/\/*$/, '/');
  return pages.find((p) => p.path === path) ?? notFoundPage;
}

/** From Home down to the page itself. */
export function breadcrumbs(page: Page): { name: string; path: string }[] {
  if (page.kind === 'home') return [];
  const parent = pages.find((p) => p.path === page.parent);
  return [homePage, ...(parent ? [parent] : []), page].map(({ name, path }) => ({ name, path }));
}
