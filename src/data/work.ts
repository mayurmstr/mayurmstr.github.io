import { DIAGRAM_WIDTH, at2, heightFor, type DiagramSpec } from '../lib/diagram.ts';

export interface Project {
  name: string;
  kind: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo: string;
  report: { label: string; url: string };
  image: { src: string; alt: string; width: number; height: number };
}

export const projects: Project[] = [
  {
    name: 'AI Playwright Test Agent',
    kind: 'AI agent · open source',
    description:
      'Browser tests written in plain English. A rule parser handles most steps without a model call; Claude resolves the rest from an accessibility snapshot and picks a stable locator. Locators self-heal when the UI changes, and assertion failures are never healed away.',
    highlights: [
      'Record mode turns clicks into plain-English steps',
      'Visual regression, API and axe accessibility steps',
      'Parallel workers, retries, flaky detection, HTML and JUnit reports',
    ],
    stack: ['Node.js', 'Playwright', 'Claude API', '101 tests'],
    repo: 'https://github.com/mayurmstr/ai-playwright-test-agent',
    report: { label: 'Live report', url: 'https://mayurmstr.github.io/ai-playwright-test-agent/' },
    image: {
      src: '/assets/img/agent-report.png',
      alt: 'Test report from the AI Playwright Test Agent showing plain-English steps and results',
      width: 1440,
      height: 1700,
    },
  },
  {
    name: 'LLM Eval Framework',
    kind: 'AI quality · open source',
    description:
      'Testing an AI feature like any other product: groundedness, LLM-as-judge with human calibration, prompt-injection and safety cases, prompt-version regression and cost budgets, behind a CI quality gate.',
    highlights: ['Calibrated LLM judge', 'Safety and injection suite', 'CI gate with cost budgets'],
    stack: ['Python', 'pytest', 'Claude API', '261 tests'],
    repo: 'https://github.com/mayurmstr/llm-eval-framework',
    report: { label: 'Live report', url: 'https://mayurmstr.github.io/llm-eval-framework/' },
    image: {
      src: '/assets/img/llm-eval-report.png',
      alt: 'LLM evaluation report with CI gate results and score cards',
      width: 1280,
      height: 1600,
    },
  },
  {
    name: 'Playwright + TypeScript Framework',
    kind: 'Test framework · open source',
    description:
      'Page objects, typed fixtures and saved logins. UI, API, visual, accessibility and mobile tests across three browsers, with 4-way sharded CI merged into one report.',
    highlights: [
      'Typed fixtures and zod schemas',
      'Three browsers plus mobile',
      '4-way sharded CI',
    ],
    stack: ['TypeScript', 'Playwright', 'zod', '82 tests'],
    repo: 'https://github.com/mayurmstr/playwright-typescript-framework',
    report: {
      label: 'Live report',
      url: 'https://mayurmstr.github.io/playwright-typescript-framework/',
    },
    image: {
      src: '/assets/img/ts-report.png',
      alt: 'Playwright HTML report with passing tests across browsers',
      width: 1280,
      height: 800,
    },
  },
  {
    name: 'Robot Framework + Playwright',
    kind: 'Test framework · open source',
    description:
      'A keyword-driven framework with data-driven and API tests, Docker parallel runs, Robocop linting and Allure reports published from CI.',
    highlights: [
      'Keyword-driven and data-driven',
      'Docker parallel runs',
      'Allure reports from CI',
    ],
    stack: ['Robot Framework', 'Python', 'Docker', '29 tests'],
    repo: 'https://github.com/mayurmstr/playwright-robot-ui-automation',
    report: {
      label: 'Allure report',
      url: 'https://mayurmstr.github.io/playwright-robot-ui-automation/',
    },
    image: {
      src: '/assets/img/robot-allure.png',
      alt: 'Allure report showing 29 of 29 tests passed',
      width: 1280,
      height: 800,
    },
  },
];

/** How an AI agent is put together: the shape used for every agent engagement. */
export const agentArchitecture: DiagramSpec = {
  title: 'How an AI agent is built',
  description:
    'A request goes to the agent, which plans the next step and acts through narrow MCP tools. Every result passes automated checks (evals and guardrails), and consequential actions wait for human approval before they are carried out.',
  width: DIAGRAM_WIDTH,
  height: heightFor(3),
  nodes: [
    at2(0, 0, { id: 'request', label: 'Request', sub: 'task or event' }),
    at2(1, 0, { id: 'agent', label: 'Agent', sub: 'plans the next step', tone: 'accent' }),
    at2(1, 1, { id: 'tools', label: 'Tools via MCP', sub: 'narrow, read-first' }),
    at2(0, 1, { id: 'checks', label: 'Checks', sub: 'evals · guardrails' }),
    at2(0, 2, { id: 'human', label: 'Human approval', sub: 'for consequential steps' }),
    at2(1, 2, { id: 'done', label: 'Action & audit trail', sub: 'every decision logged' }),
  ],
  edges: [
    { from: 'request', to: 'agent' },
    { from: 'agent', to: 'tools', label: 'call' },
    { from: 'tools', to: 'checks', label: 'result' },
    { from: 'checks', to: 'agent', dashed: true, label: 'retry' },
    { from: 'checks', to: 'human' },
    { from: 'human', to: 'done' },
  ],
};

export const testAgentFlow: DiagramSpec = {
  title: 'AI Playwright Test Agent flow',
  description:
    'A plain-English step goes to a rule parser. If a rule matches it becomes a stable locator directly; otherwise Claude resolves it from the accessibility snapshot. The locator runs in Playwright; if it breaks, a self-heal step re-resolves it. Assertions are never healed.',
  width: DIAGRAM_WIDTH,
  height: heightFor(3),
  nodes: [
    at2(0, 0, { id: 'step', label: 'Plain-English step', sub: '“Click Sign in”' }),
    at2(1, 0, { id: 'rules', label: 'Rule parser', sub: 'no model call' }),
    at2(1, 1, {
      id: 'claude',
      label: 'Claude resolver',
      sub: 'accessibility snapshot',
      tone: 'accent',
    }),
    at2(0, 1, { id: 'locator', label: 'Stable locator', sub: 'role · label · text' }),
    at2(0, 2, { id: 'run', label: 'Playwright run', sub: 'workers · retries' }),
    at2(1, 2, { id: 'heal', label: 'Self-heal', sub: 'never on assertions' }),
  ],
  edges: [
    { from: 'step', to: 'rules' },
    { from: 'rules', to: 'locator', label: 'match' },
    { from: 'rules', to: 'claude', label: 'no match' },
    { from: 'claude', to: 'locator' },
    { from: 'locator', to: 'run' },
    { from: 'run', to: 'heal', label: 'broke' },
    { from: 'heal', to: 'claude', dashed: true },
  ],
};

export interface AgentDemo {
  id: string;
  name: string;
  tagline: string;
  description: string;
  safety: string;
  stack: string[];
  repo: string;
  image: { src: string; alt: string; width: number; height: number };
}

/**
 * Open-source agents built on Claude. Each ships an offline demo mode (clearly labelled, no API key
 * needed), an evaluation suite and a CI pipeline. Test counts are from the latest local runs.
 */
export const agents: AgentDemo[] = [
  {
    id: 'docs-qa-agent',
    name: 'Documents Q&A agent',
    tagline: 'Chat with your documents',
    description:
      'Answers questions from your PDFs, Word files and notes, and cites the exact passage behind every answer. If the answer is not in your documents, it says so instead of guessing.',
    safety:
      'Every citation and quote is checked against the source; low-relevance questions are declined.',
    stack: ['Python', 'Claude API', 'BM25 search', '155 tests'],
    repo: 'https://github.com/mayurmstr/docs-qa-agent',
    image: {
      src: '/assets/img/agent-docs-qa.jpg',
      alt: 'Documents Q&A agent answering a vacation-policy question with a highlighted source citation',
      width: 1280,
      height: 800,
    },
  },
  {
    id: 'data-analyst-agent',
    name: 'Data analyst agent',
    tagline: 'Ask your data in plain English',
    description:
      'Load a CSV or Excel file and ask a question. You get the answer, the exact SQL that produced it, the result table and a chart, plus an audit trail of every step the agent took.',
    safety:
      'SQL is strictly read-only, enforced in four layers; every number is traced to a query result.',
    stack: ['Python', 'Claude tool use', 'SQLite', '203 tests'],
    repo: 'https://github.com/mayurmstr/data-analyst-agent',
    image: {
      src: '/assets/img/agent-data-analyst.jpg',
      alt: 'Data analyst agent showing revenue by region with the SQL query and result table',
      width: 1280,
      height: 800,
    },
  },
  {
    id: 'inbox-assistant-agent',
    name: 'Inbox assistant',
    tagline: 'Triage email and draft replies',
    description:
      'Sorts an inbox by priority, summarises each conversation, pulls out tasks and due dates, and drafts replies in the tone you choose, ready for you to review and send yourself.',
    safety:
      'It has no way to send email. Phishing and prompt-injection emails are flagged, never acted on.',
    stack: ['Python', 'Claude API', 'Structured output', '165 tests'],
    repo: 'https://github.com/mayurmstr/inbox-assistant-agent',
    image: {
      src: '/assets/img/agent-inbox.jpg',
      alt: 'Inbox assistant showing a prioritised inbox, suspicious emails flagged and a draft reply',
      width: 1280,
      height: 800,
    },
  },
  {
    id: 'meeting-notes-agent',
    name: 'Meeting notes agent',
    tagline: 'Transcripts into decisions and actions',
    description:
      'Turns a meeting transcript (text, VTT or SRT) into a summary, decisions, action items with owners and due dates, open questions and a follow-up email draft.',
    safety:
      'Every owner, timestamp and decision is checked against the transcript; anything unproven is flagged.',
    stack: ['Python', 'Claude API', 'Grounding checks', '166 tests'],
    repo: 'https://github.com/mayurmstr/meeting-notes-agent',
    image: {
      src: '/assets/img/agent-meeting-notes.jpg',
      alt: 'Meeting notes agent showing a summary, decision and action item counts for a client call',
      width: 1280,
      height: 800,
    },
  },
];
