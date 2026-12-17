/**
 * Brand, contact and URL settings. Pure data: imported by the app, the prerender step and
 * vite.config.ts, so it must not import React, CSS or browser-only code.
 */
export const DEFAULT_SITE_URL = 'https://softwaremistry.in';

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
  title: 'Software Mistry | Software, Test Automation & AI Agents',
  description:
    'Software Mistry builds web apps, APIs and AI agents, and tests web, mobile and AI software. 15 years of engineering, based in Pune, working worldwide.',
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
  lastUpdated: '2026-12-17',
} as const;

export const enquiryHref = `mailto:${site.email}?subject=${encodeURIComponent(site.enquirySubject)}`;

/** Main navigation. `contact` is shown as the button. */
export const navItems = [
  { path: '/services/', label: 'Services' },
  { path: '/work/', label: 'Work' },
  { path: '/insights/', label: 'Insights' },
  { path: '/about/', label: 'About' },
  { path: '/contact/', label: 'Contact us' },
] as const;
