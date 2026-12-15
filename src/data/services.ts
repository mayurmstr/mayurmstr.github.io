export interface Service {
  id: string;
  title: string;
  summary: string;
  includes: string[];
  proof: { label: string; url: string }[];
}

export const services: Service[] = [
  {
    id: 'product-engineering',
    title: 'Product engineering',
    summary:
      'Web apps, APIs and integrations built end to end, with tests and continuous integration from the first commit.',
    includes: [
      'TypeScript / Node.js, Python and Java services',
      'REST APIs, microservices and third-party integrations',
      'CI/CD with GitHub Actions and Docker',
    ],
    proof: [
      { label: 'Source of this site', url: 'https://github.com/mayurmstr/mayurmstr.github.io' },
    ],
  },
  {
    id: 'test-automation',
    title: 'Test automation & quality engineering',
    summary:
      'A UI, API, visual and accessibility test suite for your product, running in CI with reports your team can open.',
    includes: [
      'Playwright, Robot Framework and pytest frameworks',
      'Sharded CI runs merged into one published report',
      'Test strategy and release quality for existing products',
    ],
    proof: [
      {
        label: 'playwright-typescript-framework',
        url: 'https://github.com/mayurmstr/playwright-typescript-framework',
      },
      {
        label: 'playwright-robot-ui-automation',
        url: 'https://github.com/mayurmstr/playwright-robot-ui-automation',
      },
    ],
  },
  {
    id: 'ai-agents',
    title: 'AI agents & automation',
    summary:
      'Agents built for your requirements that do real work in your workflows: document Q&A, data analysis, inbox and meeting assistants, browser automation and internal tools, with guardrails and human approval.',
    includes: [
      'Document, data, email and meeting agents grounded in your own content',
      'Tool-using agents with step budgets, MCP tools and audit trails',
      'Human-in-the-loop approval for consequential actions',
    ],
    proof: [
      { label: 'docs-qa-agent', url: 'https://github.com/mayurmstr/docs-qa-agent' },
      { label: 'data-analyst-agent', url: 'https://github.com/mayurmstr/data-analyst-agent' },
      {
        label: 'inbox-assistant-agent',
        url: 'https://github.com/mayurmstr/inbox-assistant-agent',
      },
      { label: 'meeting-notes-agent', url: 'https://github.com/mayurmstr/meeting-notes-agent' },
      {
        label: 'ai-playwright-test-agent',
        url: 'https://github.com/mayurmstr/ai-playwright-test-agent',
      },
    ],
  },
  {
    id: 'ai-evaluation',
    title: 'AI evaluation & quality gates',
    summary:
      'Evidence that your AI feature is accurate, safe and affordable before it ships, and a CI gate that keeps it that way.',
    includes: [
      'Groundedness checks and calibrated LLM-as-judge',
      'Safety and prompt-injection test cases',
      'Prompt-version regression and cost budgets in CI',
    ],
    proof: [
      { label: 'llm-eval-framework', url: 'https://github.com/mayurmstr/llm-eval-framework' },
    ],
  },
];

export const engagements = [
  {
    title: 'Fixed-scope project',
    text: 'A defined outcome, agreed milestones and a handover with documentation.',
  },
  {
    title: 'Ongoing support',
    text: 'A monthly arrangement for improvements, maintenance and keeping test suites healthy.',
  },
];
