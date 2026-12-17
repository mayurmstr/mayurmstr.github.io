import { background, bio, education, skillGroups, story } from '../data/about.ts';
import { articlePath, articles } from '../data/articles.ts';
import { casePath, caseStudies, workItem } from '../data/caseStudies.ts';
import { faqs } from '../data/faq.ts';
import { pages } from '../data/pages.ts';
import { principles, processSteps } from '../data/process.ts';
import { serviceGroups, servicePages, servicePath } from '../data/servicePages.ts';
import { engagements } from '../data/services.ts';
import { site } from '../data/site.ts';

const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
  'Bingbot',
  'Applebot-Extended',
];

export function robotsTxt(siteUrl: string): string {
  const blocks = ['User-agent: *', 'Allow: /', ''];
  for (const bot of AI_CRAWLERS) blocks.push(`User-agent: ${bot}`, 'Allow: /', '');
  blocks.push(`Sitemap: ${siteUrl}/sitemap.xml`, '');
  return blocks.join('\n');
}

export function sitemapXml(siteUrl: string): string {
  const urls = pages.map(
    ({ path }) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${site.lastUpdated}</lastmod>
  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

/** llms.txt (https://llmstxt.org): a concise, link-rich summary for language models. */
export function llmsTxt(siteUrl: string): string {
  const link = (name: string, path: string, text: string) =>
    `- [${name}](${siteUrl}${path}): ${text}`;
  return `# ${site.brand}

> ${site.description}

${site.brand} is a founder-led software company led by ${site.founder} (${site.locality}, ${site.countryName}, ${site.timezone}). It works remotely with teams worldwide.

${serviceGroups
  .map(
    (g) => `## Services: ${g.name}

${servicePages
  .filter((s) => s.group === g.id)
  .map((s) => link(s.name, servicePath(s.slug), s.summary))
  .join('\n')}
`,
  )
  .join('\n')}
## Case studies

${caseStudies.map((c) => link(c.name, casePath(c.slug), c.description)).join('\n')}

## Insights

${articles.map((a) => link(a.headline, articlePath(a.slug), a.description)).join('\n')}

## Company

${link('About', '/about/', story[0] ?? '')}
${link('Contact', '/contact/', `Email ${site.email}. Also answers common questions about working together.`)}
- GitHub: ${site.github}
- LinkedIn: ${site.linkedin}

## Optional

- [Full text of the site](${siteUrl}/llms-full.txt)
`;
}

/** The whole site as plain text, for assistants that prefer one document. */
export function llmsFullTxt(siteUrl: string): string {
  const out: string[] = [`# ${site.brand}: ${site.tagline}`, site.description];
  const add = (...text: string[]) => out.push(...text);
  const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
  add(`Website: ${siteUrl}/\nContact: ${site.email}`);

  for (const s of servicePages) {
    add(`## Service: ${s.name}`, `${siteUrl}${servicePath(s.slug)}`, s.intro);
    add(`${s.fit.title}:\n${list(s.fit.items)}`);
    add(list(s.deliverables.map((d) => `${d.title}: ${d.text}`)));
    add(`### ${s.approach.title}`, ...s.approach.paragraphs);
    if (s.evidence.length) add(list(s.evidence.map((e) => `${e.name}: ${e.text}`)));
    if (s.evidenceNote) add(s.evidenceNote);
    for (const f of s.faqs) add(`### ${f.q}`, f.a);
  }
  add('## Engagement models', list(engagements.map((e) => `${e.title}: ${e.text}`)));
  add('## How we work', list(processSteps.map((s) => `${s.title}: ${s.text}`)));
  add(list(principles.map((p) => `${p.title}: ${p.text}`)));

  for (const c of caseStudies) {
    const w = workItem(c.name);
    add(`## Case study: ${c.name}`, `${siteUrl}${casePath(c.slug)}`, w.summary);
    add('### The problem', ...c.problem, '### What we built', ...c.solution);
    add(list(c.features.map((f) => `${f.title}: ${f.text}`)));
    add(`Results:\n${list(c.results.map((r) => `${r.value} ${r.label}`))}`, c.resultsNote);
    add(`Known limits:\n${list(c.limits)}`);
    add(
      `Stack: ${w.stack.join(', ')}\nCode: ${w.repo}${w.report ? `\nReport: ${w.report.url}` : ''}`,
    );
  }
  for (const a of articles) {
    add(`## Article: ${a.headline}`, `${siteUrl}${articlePath(a.slug)}`);
    add(`By ${site.founder}, ${a.published}`, a.intro);
    for (const s of a.sections) {
      add(`### ${s.heading}`);
      for (const b of s.blocks) {
        add(typeof b === 'string' ? b : 'code' in b ? `\`\`\`\n${b.code}\n\`\`\`` : list(b.list));
      }
    }
    if (a.sources) add(`Sources:\n${list(a.sources.map((s) => `${s.label}: ${s.url}`))}`);
  }
  add('## About us', ...story, `### ${site.founder}`, ...bio);
  add(list(background.map((r) => `${r.role}, ${r.org} (${r.period}): ${r.points.join(' ')}`)));
  add(education, list(skillGroups.map((g) => `${g.area}: ${g.items.join(', ')}`)));
  add('## FAQ');
  for (const f of faqs) add(`### ${f.q}`, f.a);
  return `${out.join('\n\n')}\n`;
}
