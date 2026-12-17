import { site } from './site.ts';

export interface Faq {
  q: string;
  a: string;
}

/** Answer-first, factual. Rendered on the page and as FAQPage JSON-LD (kept identical). */
export const faqs: Faq[] = [
  {
    q: 'What does Software Mistry do?',
    a: 'Software Mistry builds software end to end: web apps, APIs and integrations, test automation for web apps, mobile apps and APIs, AI agents for business workflows, and testing that checks AI agents, models and features before they ship.',
  },
  {
    q: 'Who is Software Mistry for?',
    a: 'Product teams and businesses that need a reliable feature, integration or AI agent delivered with tests and CI, or that want automated testing added to software they already have.',
  },
  {
    q: 'How do engagements work?',
    a: 'Either a fixed-scope project with agreed milestones and a documented handover, or ongoing monthly support for improvements and maintenance. Every engagement starts with a discovery call.',
  },
  {
    q: 'What kinds of AI agents can you build?',
    a: 'Agents built around your requirements, such as a documents Q&A agent that answers from your files with citations, a data analyst agent that answers questions from spreadsheets with read-only SQL, an inbox assistant that triages email and drafts replies without being able to send, and a meeting notes agent that turns transcripts into decisions and action items. All four are open source, and each has a case study in our Work section.',
  },
  {
    q: 'How are AI agents kept safe and reliable?',
    a: 'Our agents act only through narrow, well-described tools; deterministic rules run before any model call; consequential actions need human approval; and evals, guardrails and cost budgets run in CI so changes are tested like any other code.',
  },
  {
    q: 'Which test automation tools do you use?',
    a: 'For web and APIs we mainly use Playwright with TypeScript, Robot Framework and pytest, running UI, API, visual and accessibility tests in GitHub Actions with sharded runs and published HTML or Allure reports.',
  },
  {
    q: 'Where are you based, and do you work remotely?',
    a: `We are based in ${site.locality}, ${site.countryName} (${site.timezone}) and work remotely with teams worldwide. Meeting times that suit both sides are agreed per project.`,
  },
  {
    q: 'Who is behind Software Mistry?',
    a: `${site.founder}, our founder and lead engineer: a software and test architect with ${site.yearsExperience} years of engineering experience, including building AI browser automation for an enterprise AI platform and leading a team of 8 engineers.`,
  },
  {
    q: 'How do we start a project?',
    a: `Email ${site.email} with a short description of what you want to build or fix. We will reply with a few questions and a time for a discovery call.`,
  },
];
