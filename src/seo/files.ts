import { background, bio, education, skillGroups } from '../data/about.ts';
import { faqs } from '../data/faq.ts';
import { principles, processSteps } from '../data/process.ts';
import { engagements, services } from '../data/services.ts';
import { enquiryHref, site } from '../data/site.ts';
import { agents, projects } from '../data/work.ts';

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
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${site.lastUpdated}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

/** llms.txt (https://llmstxt.org): a concise, link-rich summary for language models. */
export function llmsTxt(siteUrl: string): string {
  return `# ${site.brand}

> ${site.description}

${site.brand} is the independent software practice of ${site.founder} (${site.locality}, ${site.countryName}, ${site.timezone}). It delivers product engineering, test automation, AI agents and AI evaluation for teams worldwide, remotely.

## Services

${services.map((s) => `- [${s.title}](${siteUrl}/#${s.id}): ${s.summary}`).join('\n')}

## Selected work

${projects.map((p) => `- [${p.name}](${p.repo}): ${p.description} Live report: ${p.report.url}`).join('\n')}

## Open-source AI agents

${agents.map((a) => `- [${a.name}](${a.repo}): ${a.description} Safety: ${a.safety}`).join('\n')}

## About

- [About ${site.founder}](${siteUrl}/#about): ${bio[0]}
- [How projects run](${siteUrl}/#process): ${processSteps.map((s) => s.title).join(' → ')}.
- [FAQ](${siteUrl}/#faq): engagement models, AI agent safety, tools, location.

## Contact

- Email: ${site.email}
- GitHub: ${site.github}
- LinkedIn: ${site.linkedin}

## Optional

- [Full text of the site](${siteUrl}/llms-full.txt)
`;
}

/** The whole site as plain text, for assistants that prefer one document. */
export function llmsFullTxt(siteUrl: string): string {
  const lines: string[] = [
    `# ${site.brand} — ${site.tagline}`,
    '',
    site.description,
    '',
    `Website: ${siteUrl}/`,
    `Contact: ${site.email} (${enquiryHref})`,
    '',
    '## Services',
    '',
  ];
  for (const s of services) {
    lines.push(`### ${s.title}`, '', s.summary, '', ...s.includes.map((i) => `- ${i}`));
    lines.push(`- Example: ${s.proof.map((p) => `${p.label} (${p.url})`).join(', ')}`, '');
  }
  lines.push('### Engagement models', '', ...engagements.map((e) => `- ${e.title}: ${e.text}`), '');
  lines.push('## Selected work', '');
  for (const p of projects) {
    lines.push(`### ${p.name}`, '', `${p.kind}. ${p.description}`, '');
    lines.push(...p.highlights.map((h) => `- ${h}`), `- Stack: ${p.stack.join(', ')}`);
    lines.push(`- Code: ${p.repo}`, `- ${p.report.label}: ${p.report.url}`, '');
  }
  lines.push('## Open-source AI agents', '');
  for (const a of agents) {
    lines.push(`### ${a.name}: ${a.tagline}`, '', a.description, '');
    lines.push(`- Safety: ${a.safety}`, `- Stack: ${a.stack.join(', ')}`, `- Code: ${a.repo}`, '');
  }
  lines.push(
    '## How I work',
    '',
    ...processSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`),
    '',
  );
  lines.push(...principles.map((p) => `- ${p.title}: ${p.text}`), '');
  lines.push(`## About ${site.founder}`, '', ...bio.flatMap((b) => [b, '']));
  for (const r of background) {
    lines.push(`- ${r.role}, ${r.org} (${r.period}): ${r.points.join(' ')}`);
  }
  lines.push(`- Education: ${education}`, '');
  lines.push(...skillGroups.map((g) => `- ${g.area}: ${g.items.join(', ')}`), '');
  lines.push('## FAQ', '');
  for (const f of faqs) lines.push(`### ${f.q}`, '', f.a, '');
  return lines.join('\n');
}
