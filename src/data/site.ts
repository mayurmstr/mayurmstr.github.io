/**
 * Brand, contact and URL settings. Pure data: imported by the app, the prerender step and
 * vite.config.ts, so it must not import React, CSS or browser-only code.
 */
export const DEFAULT_SITE_URL = 'https://mayurmstr.github.io';

/** Absolute site URL without a trailing slash. Override at build time with VITE_SITE_URL. */
export function resolveSiteUrl(value?: string | null): string {
  const url = (value ?? '').trim() || DEFAULT_SITE_URL;
  return url.replace(/\/+$/, '');
}

export const site = {
  brand: 'Software Mistry',
  monogram: 'SM',
  founder: 'Mayur Mistry',
  founderTitle: 'Founder & lead engineer',
  tagline: 'End-to-end software, test automation & AI agents',
  title: 'Software Mistry — End-to-end software, testing & AI agents',
  description:
    'Software Mistry builds web apps, APIs and AI agents end to end, with test automation and CI from day one. 15 years of engineering. Based in Pune, working worldwide.',
  locality: 'Pune',
  region: 'Maharashtra',
  country: 'IN',
  countryName: 'India',
  timezone: 'IST (UTC+5:30)',
  yearsExperience: 15,
  email: 'mayurmstr@gmail.com',
  enquirySubject: 'Project enquiry',
  github: 'https://github.com/mayurmstr',
  githubHandle: 'mayurmstr',
  linkedin: 'https://www.linkedin.com/in/mayur-mistry-a87927a8',
  sourceUrl: 'https://github.com/mayurmstr/mayurmstr.github.io',
  ogImage: '/og.png',
  lastUpdated: '2026-12-15',
} as const;

export const enquiryHref = `mailto:${site.email}?subject=${encodeURIComponent(site.enquirySubject)}`;

export const navItems = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Start a project' },
] as const;
