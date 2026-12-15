import { knowsAbout } from '../data/about.ts';
import { faqs } from '../data/faq.ts';
import { services } from '../data/services.ts';
import { site } from '../data/site.ts';
import { agents } from '../data/work.ts';

/** schema.org graph for the home page: business, founder, website and the visible FAQ. */
export function structuredData(siteUrl: string) {
  const home = `${siteUrl}/`;
  const orgId = `${home}#business`;
  const personId = `${home}#mayur-mistry`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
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
        sameAs: [site.github, site.linkedin],
        knowsAbout,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Software services',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.title,
              description: s.summary,
              url: `${home}#${s.id}`,
              provider: { '@id': orgId },
              areaServed: 'Worldwide',
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: site.founder,
        jobTitle: site.founderTitle,
        description: `Software and test architect with ${site.yearsExperience} years of engineering experience.`,
        url: `${home}#about`,
        email: site.email,
        worksFor: { '@id': orgId },
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.locality,
          addressCountry: site.country,
        },
        knowsAbout,
        sameAs: [site.github, site.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': `${home}#website`,
        url: home,
        name: site.brand,
        description: site.description,
        inLanguage: 'en',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'ItemList',
        '@id': `${home}#agents`,
        name: 'Open-source AI agents by Software Mistry',
        itemListElement: agents.map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: a.name,
            description: a.description,
            codeRepository: a.repo,
            programmingLanguage: 'Python',
            license: 'https://opensource.org/licenses/MIT',
            author: { '@id': personId },
            publisher: { '@id': orgId },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${home}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}
