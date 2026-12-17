import { knowsAbout } from '../data/about.ts';
import type { Faq } from '../data/faq.ts';
import { faqs } from '../data/faq.ts';
import { breadcrumbs, type Page } from '../data/pages.ts';
import { servicePages, servicePath } from '../data/servicePages.ts';
import { site } from '../data/site.ts';
import { workItem } from '../data/caseStudies.ts';

/** schema.org graph for a page. Only describes what the page itself shows. */
export function structuredData(siteUrl: string, page: Page) {
  const home = `${siteUrl}/`;
  const url = `${siteUrl}${page.path}`;
  const orgId = `${home}#business`;
  const personId = `${home}#mayur-mistry`;

  const business = {
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: site.brand,
    description: site.description,
    url: home,
    logo: `${siteUrl}/favicon-512.png`,
    image: `${siteUrl}${site.ogImage}`,
    email: site.email,
    founder: { '@id': personId },
    areaServed: 'Worldwide',
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    sameAs: [site.github],
    knowsAbout,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software services',
      itemListElement: servicePages.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          description: s.summary,
          url: `${siteUrl}${servicePath(s.slug)}`,
        },
      })),
    },
  };
  const person = {
    '@type': 'Person',
    '@id': personId,
    name: site.founder,
    jobTitle: site.founderTitle,
    description: `Software and test architect with ${site.yearsExperience} years of engineering experience.`,
    url: `${siteUrl}/about/`,
    worksFor: { '@id': orgId },
    knowsAbout,
    sameAs: [site.github, site.linkedin],
  };
  const org = { '@type': 'ProfessionalService', '@id': orgId, name: site.brand, url: home };
  const author = {
    '@type': 'Person',
    '@id': personId,
    name: site.founder,
    url: `${siteUrl}/about/`,
  };
  const faqPage = (items: Faq[]) => ({
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

  const own = (): Record<string, unknown>[] => {
    switch (page.kind) {
      case 'home':
        return [
          business,
          person,
          {
            '@type': 'WebSite',
            '@id': `${home}#website`,
            url: home,
            name: site.brand,
            description: site.description,
            inLanguage: 'en',
            publisher: { '@id': orgId },
          },
        ];
      case 'about':
        return [
          { '@type': 'AboutPage', url, name: page.title, about: { '@id': orgId } },
          business,
          person,
        ];
      case 'contact':
        return [
          { '@type': 'ContactPage', url, name: page.title, about: { '@id': orgId } },
          org,
          faqPage(faqs),
        ];
      case 'service':
        return [
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: page.service.name,
            serviceType: page.service.name,
            description: page.description,
            url,
            areaServed: 'Worldwide',
            provider: org,
          },
          faqPage(page.service.faqs),
        ];
      case 'case': {
        const w = workItem(page.study.name);
        return [
          {
            '@type': 'SoftwareSourceCode',
            '@id': `${url}#project`,
            name: page.study.name,
            description: page.description,
            url,
            codeRepository: w.repo,
            image: `${siteUrl}${w.image.src}`,
            license: 'https://opensource.org/licenses/MIT',
            author,
            publisher: org,
          },
        ];
      }
      case 'article':
        return [
          {
            '@type': 'BlogPosting',
            '@id': `${url}#article`,
            headline: page.article.headline,
            description: page.description,
            url,
            mainEntityOfPage: url,
            datePublished: page.article.published,
            dateModified: page.article.published,
            image: `${siteUrl}${site.ogImage}`,
            inLanguage: 'en',
            author,
            publisher: org,
          },
        ];
      default:
        return [];
    }
  };

  const crumbs = breadcrumbs(page);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...own(),
      ...(crumbs.length
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: crumbs.map((c, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: c.name,
                item: `${siteUrl}${c.path}`,
              })),
            },
          ]
        : []),
    ],
  };
}
