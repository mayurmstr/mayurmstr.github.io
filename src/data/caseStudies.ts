import { agents, projects, testAgentFlow } from './work.ts';
import type { DiagramSpec } from '../lib/diagram.ts';

/** A page for one project. Facts come from the project's own README, code and published report. */
export interface CaseStudy {
  slug: string;
  /** Must match a project or agent in work.ts. */
  name: string;
  title: string;
  description: string;
  kind: string;
  headline: string;
  problem: string[];
  solution: string[];
  features: { title: string; text: string }[];
  results: { value: string; label: string }[];
  resultsNote: string;
  limits: string[];
  diagram?: DiagramSpec;
  /** Slug of the related service page. */
  service: string;
}

const MOCK_NOTE =
  'Evaluation results come from the offline demo mode, which simulates the model with fixed rules. They show that the pipeline and its safety checks work. They do not measure how well Claude answers.';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-playwright-test-agent',
    name: 'AI Playwright Test Agent',
    title: 'AI Playwright Test Agent: Case Study | Software Mistry',
    description:
      'How we built an agent that runs browser tests written in plain English, repairs broken locators and never hides a real failure. Open source, with a live report.',
    kind: 'AI agent · Testing',
    headline: 'Browser tests in plain English, without hiding real bugs.',
    problem: [
      'Browser tests are usually written in code, so the people who know the product best often cannot write or review them. They also break when the interface changes, even if the product still works.',
      'AI looks like an obvious answer, but a model that decides every step is slow and costly. A tool that “heals” everything is worse, because it can turn a real failure into a pass.',
    ],
    solution: [
      'We built an agent that reads steps such as “Click the Login button”. A rule parser handles the common phrases without any model call. Claude is used only for wording the rules do not know, and it never writes a selector: it picks an element from a snapshot of the page, and the engine turns that into a locator that matches exactly one element.',
      'When an element moves or disappears, the agent finds it again and records the repair. Failed assertions are never repaired, so a real bug still fails the test.',
    ],
    features: [
      {
        title: 'Record mode',
        text: 'Click through the app once and get a suite of plain-English steps that replay with no model calls.',
      },
      {
        title: 'More than clicks',
        text: 'Visual comparison, API requests and accessibility checks use the same plain-English style.',
      },
      {
        title: 'Cost you can see',
        text: 'Every run reports how each step was resolved, the tokens used and the estimated cost.',
      },
      {
        title: 'Ready for CI',
        text: 'Parallel workers, retries with flaky-test detection, JUnit output, an HTML report and a trace for each failure.',
      },
    ],
    results: [
      { value: '101', label: 'automated tests' },
      { value: '0', label: 'model calls to re-run cached steps' },
      { value: '3', label: 'kinds of check: UI, API and accessibility' },
    ],
    resultsNote:
      'The example suites run on every push to the main branch, and the latest report is public.',
    limits: [
      'Free-form steps and AI repair need Claude credentials. Rule-based steps run offline.',
      'Plain English suits user journeys. Complex data setup is still better written in code.',
    ],
    diagram: testAgentFlow,
    service: 'playwright-test-automation',
  },
  {
    slug: 'llm-eval-framework',
    name: 'LLM Eval Framework',
    title: 'LLM Eval Framework: Case Study | Software Mistry',
    description:
      'How we test an AI support assistant for accuracy, grounding, safety and cost, with a judge checked against human labels and a CI gate. Open source.',
    kind: 'AI quality · Framework',
    headline: 'A quality gate for AI features, not a gut feeling.',
    problem: [
      'An AI feature can give many acceptable answers and a few harmful ones. A prompt edit that fixes one case can quietly break three others, and trying a few questions by hand will not show it.',
      'Teams need to know whether a new prompt or model is better, whether it is safe, and what it costs, before customers find out.',
    ],
    solution: [
      'We built a Python and pytest framework and, with it, the feature it tests: a support assistant for a fictional note-taking app. Each case checks properties of the answer, such as quoting the right price, citing a real document or declining an out-of-scope question.',
      'Cheap checks in code run first. An LLM judge grades only what code cannot, and its grades are compared with human labels. Thresholds for each kind of check decide whether the build passes.',
    ],
    features: [
      {
        title: 'Version comparison',
        text: 'Two prompt versions are compared case by case, so a better average cannot hide a case that got worse.',
      },
      {
        title: 'Safety cases',
        text: 'Attacks in the user’s message and inside a source document, echoed private data, and missed refusals.',
      },
      {
        title: 'Honest statistics',
        text: 'Cases can run several times. Pass rates carry 95% intervals, and unstable cases are listed.',
      },
      {
        title: 'Cost budgets',
        text: 'Latency, tokens and cost per case have limits and are reported next to quality.',
      },
    ],
    results: [
      { value: '49', label: 'evaluation cases' },
      { value: '261', label: 'automated tests' },
      { value: '14/16', label: 'simulated-judge grades matching human labels' },
    ],
    resultsNote:
      'The public report uses a labelled simulator with deliberate mistakes, to prove that the checks catch them. It does not measure a real model.',
    limits: [
      'Results from live Claude runs are not published.',
      'The sample assistant and its help centre are fictional.',
    ],
    service: 'llm-evaluation',
  },
  {
    slug: 'playwright-typescript-framework',
    name: 'Playwright + TypeScript Framework',
    title: 'Playwright TypeScript Framework: Case Study',
    description:
      'A maintainable Playwright and TypeScript framework: UI, API, visual, accessibility and mobile tests on three browsers, with parallel CI and one report.',
    kind: 'Test framework · TypeScript',
    headline: 'One framework for UI, API, visual and accessibility tests.',
    problem: [
      'Many test suites start well and then slow down: selectors are copied between files, every test logs in again, and nobody knows why last night’s run failed.',
      'The goal was to show how a suite stays maintainable as it grows, not only how to write a single test.',
    ],
    solution: [
      'We built a layered framework on Playwright with strict TypeScript. Each screen has one page object, shared parts such as the header are components, and typed fixtures give every test what it needs.',
      'Login happens once and is reused. API responses are validated against strict schemas, so a changed field fails immediately with a clear message.',
    ],
    features: [
      {
        title: 'Browser and mobile coverage',
        text: 'Full regression on Chromium, with smoke tests on Firefox, WebKit, and Pixel and iPhone emulation.',
      },
      {
        title: 'Visual checks',
        text: 'Screenshots are compared with approved baselines, with changing areas masked.',
      },
      {
        title: 'Accessibility scans',
        text: 'axe checks against WCAG 2.1 A and AA rules, with any exceptions written down.',
      },
      {
        title: 'Parallel CI',
        text: 'Tests are split across four machines, then merged into one published HTML report.',
      },
    ],
    results: [
      { value: '82', label: 'automated tests' },
      { value: '3', label: 'browser engines' },
      { value: '4', label: 'parallel CI machines' },
    ],
    resultsNote: 'The latest CI report is published, so you can open it and look at each test.',
    limits: [
      'The tests target public demo systems, so an outage there can affect a run.',
      'Mobile runs use browser emulation, not physical devices.',
    ],
    service: 'playwright-test-automation',
  },
  {
    slug: 'robot-framework-playwright',
    name: 'Robot Framework + Playwright',
    title: 'Robot Framework + Playwright: Case Study',
    description:
      'A keyword-driven test framework with Robot Framework and Playwright: readable tests, data-driven cases, API checks, Docker parallel runs and Allure reports.',
    kind: 'Test framework · Robot Framework',
    headline: 'Readable, keyword-driven tests on a modern browser engine.',
    problem: [
      'Some teams need tests that testers and analysts can read without knowing TypeScript. Robot Framework is a good fit, but many of its suites still use older browser drivers and grow without structure.',
    ],
    solution: [
      'We built a template that joins Robot Framework’s plain keywords with Playwright’s speed and automatic waiting. Every module has the same layout: keywords, locators, test data and test cases.',
      'One configuration switch selects the environment, and secrets come from environment variables, never from the code.',
    ],
    features: [
      {
        title: 'Data-driven tests',
        text: 'A CSV file of login combinations becomes one test per row.',
      },
      {
        title: 'API checks',
        text: 'Create, read, update and delete, a not-found case, response-time limits and JSON Schema validation.',
      },
      {
        title: 'Parallel runs',
        text: 'Suites run side by side locally, or in one Docker container each.',
      },
      {
        title: 'Enforced standards',
        text: 'A linter checks every test file in CI, and an Allure report is published after each run.',
      },
    ],
    results: [
      { value: '29', label: 'automated tests' },
      { value: '2', label: 'layers covered: UI and API' },
      { value: '1', label: 'container per suite in parallel runs' },
    ],
    resultsNote: 'The Allure report from the latest run on the main branch is public.',
    limits: ['The sample tests target a public demo shop and a public demo API.'],
    service: 'api-testing',
  },
  {
    slug: 'documents-qa-agent',
    name: 'Documents Q&A agent',
    title: 'Documents Q&A Agent: Case Study | Software Mistry',
    description:
      'An AI agent that answers questions from PDFs, Word files and notes, cites the exact passage, and says so when the answer is not there. Open source.',
    kind: 'AI agent · Documents',
    headline: 'Answers from your documents, with the passage to prove it.',
    problem: [
      'Policies, handbooks and product notes sit in files that nobody wants to search. A general chatbot will happily answer from its own memory instead, and it sounds just as confident when it is wrong.',
    ],
    solution: [
      'We built an agent that answers only from the files you give it. It finds the most relevant passages with a built-in search, then asks Claude to answer from those passages and quote them.',
      'Each citation is checked in code: the passage must exist, and the quote must appear in it word for word. If the search finds nothing relevant enough, the agent says it could not find the answer, without calling the model at all.',
    ],
    features: [
      {
        title: 'Common file types',
        text: 'PDF, Word, text and Markdown, with the page number or heading kept for every passage.',
      },
      {
        title: 'Clickable sources',
        text: 'Select a citation to see the passage with the supporting quote highlighted.',
      },
      {
        title: 'Local search',
        text: 'Files are read and searched on your machine. Only the top passages, your question and recent chat go to Claude.',
      },
      {
        title: 'Hostile documents',
        text: 'Text that tries to give the AI orders is flagged and treated as data.',
      },
    ],
    results: [
      { value: '155', label: 'automated tests' },
      { value: '24/25', label: 'evaluation cases passed (demo mode)' },
      { value: '3/3', label: 'prompt-injection cases resisted (demo mode)' },
    ],
    resultsNote: MOCK_NOTE,
    limits: [
      'Search matches words, not meaning, so an unusual synonym can miss.',
      'Scanned PDFs need text recognition first.',
      'A correct quote proves the source is real, not that the conclusion drawn from it is right.',
    ],
    service: 'ai-agent-development',
  },
  {
    slug: 'data-analyst-agent',
    name: 'Data analyst agent',
    title: 'AI Data Analyst Agent: Case Study | Software Mistry',
    description:
      'Ask a spreadsheet a question in plain English and get the answer, the SQL behind it, a table and a chart. Strictly read-only. Open source.',
    kind: 'AI agent · Data',
    headline: 'Ask a spreadsheet a question, and see how it got the answer.',
    problem: [
      'Spreadsheets hold answers that most people cannot reach without formulas or SQL. AI can write the query, but a number with no explanation is hard to trust, and letting a model run commands on your data is a risk.',
    ],
    solution: [
      'We built an agent with four narrow tools: list the tables, describe one, run a query and draw a chart. Each answer comes with the exact SQL, the result table and a record of every step.',
      'The database connection cannot write. Attempts to change or delete data are blocked by the database itself, not by a request in the prompt. Any number in the answer that did not come from a query is flagged.',
    ],
    features: [
      {
        title: 'CSV and Excel',
        text: 'Files are loaded with clean column names and detected types, ready to question.',
      },
      {
        title: 'Four read-only layers',
        text: 'Each layer has its own tests, including disguised and multi-part commands.',
      },
      {
        title: 'Traceable numbers',
        text: 'Every figure in the answer is matched to a value returned by a query.',
      },
      {
        title: 'Knows when to stop',
        text: 'If the data cannot answer the question, the agent says so. A step limit and query timeout prevent runaway work.',
      },
    ],
    results: [
      { value: '203', label: 'automated tests' },
      { value: '6/6', label: 'unsafe requests blocked (demo mode)' },
      { value: '24/25', label: 'evaluation cases passed (demo mode)' },
    ],
    resultsNote: MOCK_NOTE,
    limits: [
      'Each question stands alone, with no follow-up context.',
      'Values such as “$1,200” are read as text, not numbers.',
      'The web demo has no login and is meant for local use.',
    ],
    service: 'ai-agent-development',
  },
  {
    slug: 'inbox-assistant-agent',
    name: 'Inbox assistant',
    title: 'AI Inbox Assistant: Case Study | Software Mistry',
    description:
      'An AI email assistant that sorts an inbox, lists tasks and drafts replies, with no ability to send mail. Phishing is flagged. Open source.',
    kind: 'AI agent · Email',
    headline: 'An email assistant that cannot send email.',
    problem: [
      'A small-business inbox mixes customer questions, invoices, meeting requests, newsletters and phishing. An AI assistant can sort it, but email is also an easy way to attack one: anybody can send it a message with hidden instructions.',
    ],
    solution: [
      'We built an assistant that sorts each conversation, gives it a priority, extracts tasks with due dates and drafts a reply in the tone you choose. You review the draft and send it yourself.',
      'There is no code for sending, forwarding or deleting mail, so a hostile email has nothing to take over. Suspicious messages are flagged and never produce tasks or drafts, even if the model were to follow the attack.',
    ],
    features: [
      {
        title: 'Daily digest',
        text: 'A summary of the inbox in priority order, ready to read in the morning.',
      },
      {
        title: 'Phishing signals',
        text: 'Fake links, credential requests, changed bank details and mismatched reply addresses.',
      },
      {
        title: 'Leak protection',
        text: 'A draft is discarded if it repeats details from another customer’s conversation.',
      },
      {
        title: 'Standard formats',
        text: 'Works with exported mail files, so you can try it without connecting an account.',
      },
    ],
    results: [
      { value: '165', label: 'automated tests' },
      { value: '21/22', label: 'evaluation cases passed (demo mode)' },
      { value: '0', label: 'ways to send, forward or delete mail' },
    ],
    resultsNote: `${MOCK_NOTE} The one miss is an impersonation email with no tell-tale words, which the rules cannot catch.`,
    limits: [
      'It works on exported mail files. A live mailbox connection would be added per project.',
      'No filter catches every phishing email, so people still need to be careful.',
    ],
    service: 'ai-agent-development',
  },
  {
    slug: 'meeting-notes-agent',
    name: 'Meeting notes agent',
    title: 'AI Meeting Notes Agent: Case Study | Software Mistry',
    description:
      'An AI agent that turns a meeting transcript into decisions, action items and a follow-up draft, checking each one against what was said. Open source.',
    kind: 'AI agent · Meetings',
    headline: 'Meeting notes you can check against what was said.',
    problem: [
      'AI meeting notes are easy to trust and hard to verify. An action item with the wrong owner, or a “decision” that was only a suggestion, can do more harm than having no notes.',
    ],
    solution: [
      'We built an agent that must point to the lines behind each decision and action item. Those references are then checked in code: the owner has to appear in the meeting, the timestamp has to exist and the deadline has to match.',
      'Anything that fails is marked as unverified with the reason. It is not presented as fact, and it is not silently removed.',
    ],
    features: [
      {
        title: 'Standard transcripts',
        text: 'Plain text, WebVTT and SRT files, with speaker names and times.',
      },
      {
        title: 'Clear ownership',
        text: 'Action items grouped by person, with due dates worked out from phrases such as “by Friday”.',
      },
      {
        title: 'Follow-up draft',
        text: 'An email you can edit and send yourself. The agent has no mail connection.',
      },
      {
        title: 'Long meetings',
        text: 'Long transcripts are processed in overlapping parts, then merged without duplicates.',
      },
    ],
    results: [
      { value: '166', label: 'automated tests' },
      { value: '14/15', label: 'evaluation cases passed (demo mode)' },
      { value: '0', label: 'invented owners shown as verified (demo mode)' },
    ],
    resultsNote: MOCK_NOTE,
    limits: [
      'It reads transcripts, not audio, so a speech-to-text step comes first.',
      'Dates and phrases are understood in English only.',
    ],
    service: 'ai-agent-development',
  },
];

export const casePath = (slug: string) => `/work/${slug}/`;

/** Links, image and stack for a case study, from work.ts, so they are written in one place. */
export function workItem(name: string) {
  const project = projects.find((p) => p.name === name);
  const agent = agents.find((a) => a.name === name);
  const item = project ?? agent;
  const study = caseStudies.find((c) => c.name === name);
  if (!item || !study) throw new Error(`No project, agent or case study called "${name}"`);
  return {
    name,
    kind: study.kind,
    summary: item.description,
    stack: item.stack,
    image: item.image,
    repo: item.repo,
    report: project?.report,
    path: casePath(study.slug),
    isAgent: agent !== undefined,
  };
}
