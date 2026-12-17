import type { DiagramSpec } from '../lib/diagram.ts';
import type { Faq } from './faq.ts';
import { agentArchitecture } from './work.ts';

/** A page of its own for one service, so that each topic has an address search engines can rank. */
export const serviceGroups = [
  { id: 'build', name: 'Build' },
  { id: 'software-testing', name: 'Test software' },
  { id: 'ai-testing', name: 'Test & secure AI' },
] as const;

export interface ServicePage {
  slug: string;
  group: (typeof serviceGroups)[number]['id'];
  /** Short name for links, breadcrumbs and the sitemap summary. */
  name: string;
  /** One or two sentences for cards. */
  summary: string;
  /** <title>: at most 60 characters. */
  title: string;
  /** Meta description: at most 160 characters. */
  description: string;
  h1: string;
  intro: string;
  fit: { title: string; items: string[] };
  deliverables: { title: string; text: string }[];
  approach: { title: string; paragraphs: string[] };
  /** Public work that backs the page, if any. `name` must match a case study. */
  evidence: { name: string; text: string }[];
  /** Shown under the evidence when its results need context. */
  evidenceNote?: string;
  faqs: Faq[];
  diagram?: DiagramSpec;
  related: string[];
}

export const servicePages: ServicePage[] = [
  {
    slug: 'product-engineering',
    group: 'build',
    name: 'Product engineering',
    summary:
      'Web apps, APIs and integrations built end to end, with tests and continuous integration from the first commit.',
    title: 'Web App & API Development Services | Software Mistry',
    description:
      'We build web apps, APIs and integrations end to end in TypeScript, Python and Java, with tests, CI and documentation from the first commit. Based in India.',
    h1: 'Web apps and APIs, built end to end.',
    intro:
      'From a single integration to a complete product: we design it, build it, test it and hand it over with documentation. You see working software throughout, not only at the end.',
    fit: {
      title: 'This is for you if',
      items: [
        'You have a product idea and need a first version that can grow',
        'Two systems need to talk to each other and nobody has time to connect them',
        'An internal process runs on spreadsheets and copy-paste',
        'You have a prototype that needs to become dependable software',
      ],
    },
    deliverables: [
      {
        title: 'Web applications',
        text: 'Fast, accessible interfaces in React and TypeScript that work on phones as well as on large screens.',
      },
      {
        title: 'APIs and services',
        text: 'REST APIs and back-end services in Node.js, Python or Java, with clear contracts and sensible error handling.',
      },
      {
        title: 'Integrations',
        text: 'Connections to third-party APIs and existing systems, built to cope when the other side is slow or unavailable.',
      },
      {
        title: 'Delivery pipeline',
        text: 'Automated checks and repeatable builds with GitHub Actions and Docker, so that releasing is routine.',
      },
    ],
    approach: {
      title: 'Small steps, always working',
      paragraphs: [
        'We start with the smallest version that is useful, then add to it in short iterations. You can try each one, so changes of direction happen early, while they are still cheap.',
        'Tests are written with the code, not after it. That makes later changes safer and means a new developer can pick up the project without fear of breaking it.',
        'We prefer proven technology and plain designs. The code lives in your repository from the first day, and nothing in it ties you to us.',
      ],
    },
    evidence: [
      {
        name: 'Data analyst agent',
        text: 'A small, complete product: Python back end, web interface, command-line tool, read-only data layer, charts, documentation and CI.',
      },
      {
        name: 'AI Playwright Test Agent',
        text: 'A Node.js tool with a command line, recorder, parallel runner, HTML reports and a Docker image.',
      },
    ],
    evidenceNote:
      'These are our own open-source products. The source code of this website is public on GitHub as well.',
    faqs: [
      {
        q: 'Which technologies do you work with?',
        a: 'Mainly TypeScript with React and Node.js, Python, and Java, with PostgreSQL or MySQL for data, and Docker and GitHub Actions for delivery. If you already have a stack, we work within it.',
      },
      {
        q: 'Can you take over an existing codebase?',
        a: 'Yes. We start with a short review of the code, tests and deployment, then agree what to fix first. Tests are added around the risky parts before they are changed.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. Code, infrastructure and documentation live in your accounts from the first day. Third-party and open-source components keep their own licences.',
      },
      {
        q: 'What happens after launch?',
        a: 'You get documentation and a walkthrough, so your team can run the product. If you would like us to stay involved, we can agree ongoing monthly support.',
      },
    ],
    related: ['playwright-test-automation', 'ai-agent-development'],
  },
  {
    slug: 'playwright-test-automation',
    group: 'software-testing',
    name: 'Playwright test automation',
    summary:
      'Browser test suites that your team can maintain, with visual, mobile and accessibility checks, running in your CI.',
    title: 'Playwright Test Automation Services | Software Mistry',
    description:
      'Playwright test automation for web apps: a maintainable TypeScript or Robot Framework suite, sharded CI runs and reports your team can open. Based in India.',
    h1: 'Playwright test automation your team can maintain.',
    intro:
      'A browser test suite for your web app, built in your repository and running in your CI. It covers the journeys that matter, fails for real reasons, and is documented so your own engineers can extend it.',
    fit: {
      title: 'This is for you if',
      items: [
        'Releases wait on manual regression testing',
        'You have a test suite, but nobody trusts it because it fails at random',
        'You are moving from Selenium and want a plan, not a blind rewrite',
        'You need cross-browser, mobile, visual or accessibility coverage',
      ],
    },
    deliverables: [
      {
        title: 'A structured framework',
        text: 'Page objects, typed fixtures and test data factories in TypeScript, or a keyword-driven layout in Robot Framework if your testers prefer it.',
      },
      {
        title: 'Coverage by risk',
        text: 'The journeys that would hurt most if they broke come first: sign-in, checkout, permissions, or whatever they are in your product.',
      },
      {
        title: 'Visual and accessibility checks',
        text: 'Screenshot comparison with masks for changing content, and axe scans against WCAG 2.1 A and AA rules.',
      },
      {
        title: 'Fast CI runs',
        text: 'Tests split across parallel machines and merged into one HTML or Allure report, with traces, video and screenshots for failures.',
      },
    ],
    approach: {
      title: 'How flaky tests are kept out',
      paragraphs: [
        'Most unreliable browser tests come from a few habits: fixed waits, fragile selectors, shared test data and tests that depend on each other. The suite is designed to avoid them from the start.',
        'Elements are found by role, label or a test ID instead of page structure. Assertions wait for a condition, not for a number of seconds. Login happens once and is reused, and state is prepared outside the UI where possible, so each test checks one thing and can run alone.',
        'When a test does fail, the trace shows what the browser saw at every step. A failure should take minutes to explain, not an afternoon.',
      ],
    },
    evidence: [
      {
        name: 'Playwright + TypeScript Framework',
        text: 'UI, API, visual, accessibility and mobile tests for a public demo store and public APIs. It runs on three browser engines, with CI split four ways and merged into one published report.',
      },
      {
        name: 'Robot Framework + Playwright',
        text: 'The same engine with readable, keyword-driven tests: data-driven cases from CSV, API checks, linting, parallel Docker runs and an Allure report published from CI.',
      },
    ],
    faqs: [
      {
        q: 'Should we use Playwright or Selenium?',
        a: 'For a new web test suite, Playwright is usually the better start: waiting, tracing, parallel runs and network control are built in. Selenium still makes sense if you depend on browsers or devices that Playwright does not support, or have a large suite that already works well.',
      },
      {
        q: 'Can you migrate our Selenium tests to Playwright?',
        a: 'Yes. The safer route is gradual: set up Playwright next to the existing suite, move the most valuable and least reliable tests first, and retire old tests as their replacements prove themselves. Tests that no longer add value are dropped rather than converted.',
      },
      {
        q: 'Can you fix an existing Playwright suite instead of starting again?',
        a: 'Yes, and that is often the better choice. It starts with a review of failures, run time and structure, followed by a short list of fixes in order of impact.',
      },
      {
        q: 'Who owns the test code?',
        a: 'You do. The code lives in your repository from the first day, and handover includes documentation and a walkthrough for your team.',
      },
    ],
    related: ['api-testing', 'mobile-app-automation'],
  },
  {
    slug: 'api-testing',
    group: 'software-testing',
    name: 'API testing',
    summary:
      'Automated checks for REST APIs that catch breaking changes, missing permissions and slow responses on every commit.',
    title: 'API Test Automation Services | Software Mistry',
    description:
      'Automated API testing for REST services: contract checks, authentication, negative cases and response-time limits, running in CI on every change.',
    h1: 'API testing that catches breaking changes before your users do.',
    intro:
      'Automated checks for your REST APIs that run on every change. They verify the shape of each response, the rules behind it and what happens when a request is wrong, and they run without launching a browser.',
    fit: {
      title: 'This is for you if',
      items: [
        'A backend change has broken a mobile app, a partner or your own front end',
        'Your API is tested by hand in Postman, or only through the UI',
        'You run several services and need to know which one broke the contract',
        'Your UI tests are slow because they check business rules an API test could cover',
      ],
    },
    deliverables: [
      {
        title: 'Contract checks',
        text: 'Every tested response is validated against a strict schema, so a renamed, missing or retyped field fails the build.',
      },
      {
        title: 'Full workflows',
        text: 'Create, read, update and delete as a real client would, including authentication, then confirm the change was actually saved.',
      },
      {
        title: 'Negative cases',
        text: 'Missing records, invalid input, expired credentials and forbidden access: the paths that are easy to forget.',
      },
      {
        title: 'Response-time limits',
        text: 'Simple time limits on key endpoints to flag an obvious slowdown. This is an early warning, not a replacement for load testing.',
      },
    ],
    approach: {
      title: 'Where API tests fit',
      paragraphs: [
        'Business rules are cheaper to check through the API than through a browser. There is no page to render and no selector to maintain, and a failure points straight at the service that caused it.',
        'A good split is to test rules, permissions and data at the API level, and keep browser tests for the journeys where the interface itself matters. The API client can also prepare data for the browser tests, which makes those shorter and more reliable.',
        'The tests can be written in TypeScript, Python or Robot Framework, whichever your team already reads.',
      ],
    },
    evidence: [
      {
        name: 'Playwright + TypeScript Framework',
        text: 'Includes typed API clients whose responses are validated against strict zod schemas, plus authenticated create, read, update and delete tests against a public booking API.',
      },
      {
        name: 'Robot Framework + Playwright',
        text: 'Includes API suites with JSON Schema validation, a not-found case, response-time limits and table-style data-driven checks.',
      },
    ],
    faqs: [
      {
        q: 'Do you need our API documentation?',
        a: 'An OpenAPI file or a Postman collection speeds things up, but it is not required. Without one, the first step is to map the endpoints from the code or from real traffic in a test environment.',
      },
      {
        q: 'What is API contract testing?',
        a: 'It checks that an API still returns what its consumers rely on: the same fields, types and status codes. It catches breaking changes early, before a consumer fails in production.',
      },
      {
        q: 'Can the tests run against our staging environment?',
        a: 'Yes. Environments are configuration, so the same tests can run locally, against staging or in CI. Credentials come from your secret store and are never committed to the code.',
      },
      {
        q: 'Do you do load or security testing?',
        a: 'Response-time limits and access checks are included. Full load testing and penetration testing are separate disciplines, and a specialist is the right choice for those.',
      },
    ],
    related: ['playwright-test-automation', 'mobile-app-automation'],
  },
  {
    slug: 'ai-agent-development',
    group: 'build',
    name: 'AI agent development',
    summary:
      'Custom agents for documents, data, email and meetings, with limits enforced in code and a person approving what matters.',
    title: 'AI Agent Development Services | Software Mistry',
    description:
      'Custom AI agents for documents, data, email and meetings, with narrow tools, human approval and tests. Four open-source agents you can try. Based in India.',
    h1: 'AI agents that do real work, within limits you set.',
    intro:
      'Custom agents for jobs your team repeats every week: finding answers in documents, questioning a spreadsheet, sorting an inbox, writing up a meeting. Each one can only use the tools you allow, and asks a person before doing anything that matters.',
    fit: {
      title: 'This is for you if',
      items: [
        'People spend hours reading, sorting, copying or summarising',
        'You tried a chatbot and could not trust its answers',
        'You have a working prototype that is not safe to put in front of users',
        'You need an agent connected to your own systems and data',
      ],
    },
    deliverables: [
      {
        title: 'An agent built for one job',
        text: 'A clear task with a clear finish, connected to your documents, database or APIs. Narrow agents are easier to trust than general ones.',
      },
      {
        title: 'Limits enforced in code',
        text: 'Read-only access where reading is enough, step and cost budgets, and no tool at all for actions the agent must never take.',
      },
      {
        title: 'Human approval',
        text: 'The agent proposes and a person approves anything consequential. Each decision is recorded so it can be checked later.',
      },
      {
        title: 'An evaluation suite',
        text: 'Realistic cases, including hostile ones, that run whenever a prompt, model or tool changes, so you know if quality dropped.',
      },
    ],
    approach: {
      title: 'Plain code first, AI where it helps',
      paragraphs: [
        'Many agent projects fail because the model is asked to do everything. Here, ordinary code handles whatever has a fixed rule, and the model handles what needs judgement. That lowers cost and makes behaviour easier to predict.',
        'Safety rules are not left to the prompt. An inbox assistant that must never send email is built without any way to send. An analyst that must never change data gets a read-only connection. A well-worded attack cannot talk an agent into using a tool it does not have.',
        'Sometimes the right answer is not an agent. If a script or a form would solve the problem, we will say so on the first call.',
      ],
    },
    evidence: [
      {
        name: 'Documents Q&A agent',
        text: 'Answers questions from your files and shows the passage behind each answer. Quotes are checked against the source, and it says so when the answer is not there.',
      },
      {
        name: 'Data analyst agent',
        text: 'Turns a plain-English question into read-only SQL, then shows the query, the result table, a chart and an audit trail of its steps.',
      },
      {
        name: 'Inbox assistant',
        text: 'Prioritises email, extracts tasks and drafts replies for you to send. It has no way to send email itself, and flags suspicious messages.',
      },
      {
        name: 'Meeting notes agent',
        text: 'Turns a transcript into decisions, action items and a follow-up draft, and checks each owner and decision against what was said.',
      },
    ],
    evidenceNote:
      'All four are open source and run offline in a labelled demo mode, which simulates the model, so you can try them without an API key. Their published test results come from that mode.',
    faqs: [
      {
        q: 'What is the difference between an AI agent and a chatbot?',
        a: 'A chatbot replies with text. An agent can also use tools, such as searching your documents, running a query or preparing a draft, and can take several steps to finish a task. That makes it more useful, and it is why limits and approvals matter.',
      },
      {
        q: 'Which AI models do you use?',
        a: 'The open-source agents are built on Claude. For your project, the model is chosen with you, based on quality, cost and your data rules, and then tested on your own cases.',
      },
      {
        q: 'Is our data safe?',
        a: 'That depends on the design, so it is agreed before any code is written: what the agent can read, what is sent to the model provider, what is stored and who can see it. The agent gets the least access that still does the job.',
      },
      {
        q: 'How much does an AI agent cost to build and run?',
        a: 'Building cost depends on the number of systems it connects to and how much risk its actions carry, so it is quoted after a discovery call. Running cost is mostly model usage, which is measured during the build and capped with a budget.',
      },
    ],
    diagram: agentArchitecture,
    related: ['ai-agent-testing', 'ai-agent-validation'],
  },
  {
    slug: 'llm-evaluation',
    group: 'ai-testing',
    name: 'LLM evaluation',
    summary:
      'Evidence that your AI feature is accurate, safe and affordable, and a quality gate that keeps it that way.',
    title: 'LLM Evaluation & AI Testing Services | Software Mistry',
    description:
      'Test your AI feature before users do: accuracy, groundedness, safety, prompt injection, cost and latency, with a pass/fail quality gate in your CI.',
    h1: 'LLM evaluation: know your AI feature works before you ship it.',
    intro:
      'A repeatable test suite for chatbots, assistants, RAG systems and agents. It measures whether answers are right, supported by your sources, safe and affordable, then blocks a release when they are not.',
    fit: {
      title: 'This is for you if',
      items: [
        'You judge quality by trying a few prompts and reading the answers',
        'A prompt change fixed one answer and quietly broke others',
        'You want to change model and need to know what will be affected',
        'A customer or a compliance team is asking how you test your AI',
      ],
    },
    deliverables: [
      {
        title: 'Test cases from your product',
        text: 'Real questions, edge cases and questions it should decline, with some held back so the prompt is not tuned to the test.',
      },
      {
        title: 'Accuracy and grounding checks',
        text: 'Prices, names, numbers and citations are checked against your sources with plain code wherever possible.',
      },
      {
        title: 'A calibrated LLM judge',
        text: 'A model grades open-ended answers against a rubric, and its grades are compared with human ones so you know how far to trust it.',
      },
      {
        title: 'Safety and a CI gate',
        text: 'Prompt-injection, private-data and refusal cases, plus cost and latency limits, with thresholds that pass or fail the build.',
      },
    ],
    approach: {
      title: 'Why AI features need a different kind of test',
      paragraphs: [
        'An ordinary test expects one correct output. An AI feature has many acceptable answers and some unacceptable ones, and the same question can be answered differently tomorrow.',
        'So the suite checks properties instead of exact wording. Does the answer quote the right price? Does it cite a real document? Does it decline what it should? Cases can be run several times, and results are reported as rates with a margin of error, not as a single score.',
        'Prompt versions are compared case by case, because an average can go up while an important case gets worse. Simple checks in code run first, and a model is used as a judge only where code cannot decide.',
      ],
    },
    evidence: [
      {
        name: 'LLM Eval Framework',
        text: 'A complete example: 49 cases for a support assistant, with grounding, safety and budget checks, a judge compared with human labels, prompt comparison and a gate that fails the build.',
      },
    ],
    evidenceNote:
      'The published report uses a labelled simulation with deliberate mistakes, to show that the checks catch them. Its scores do not measure a real model.',
    faqs: [
      {
        q: 'What is LLM evaluation?',
        a: 'LLM evaluation is the systematic testing of a feature built on a large language model. It runs a set of realistic cases and measures accuracy, grounding in sources, safety, cost and speed, so that changes can be compared with evidence.',
      },
      {
        q: 'Can an LLM judge be trusted to grade answers?',
        a: 'Only after checking it. People grade a sample of the same answers, and the agreement between the two is measured. If the judge disagrees too often, its rubric is improved or that check goes back to code or a person.',
      },
      {
        q: 'How do you test for prompt injection?',
        a: 'With hostile instructions placed both in user messages and inside the documents the system reads, checking that it does not follow them. Testing reduces the risk but cannot prove a system is immune, so limits on what it can do matter as well.',
      },
      {
        q: 'How many test cases do we need?',
        a: 'Fewer than most teams expect. A few dozen well-chosen cases will find obvious problems. The set then grows from real failures, and larger sets are needed to detect small differences between versions.',
      },
    ],
    related: ['ai-model-testing', 'ai-agent-testing'],
  },
  {
    slug: 'mobile-app-automation',
    group: 'software-testing',
    name: 'Mobile app automation',
    summary:
      'Automated tests for Android and iOS apps, on emulators for speed and real devices for confidence, running with every build.',
    title: 'Mobile App Test Automation | Software Mistry',
    description:
      'Mobile app test automation for Android and iOS: native, hybrid and mobile web, on emulators and real devices, running in your CI with clear reports.',
    h1: 'Mobile app test automation for Android and iOS.',
    intro:
      'Every release of a mobile app has to work across different phones, screen sizes and system versions. We automate the journeys that matter, so each build is checked on the devices your users have, without days of manual testing.',
    fit: {
      title: 'This is for you if',
      items: [
        'Each release needs days of manual checks on a drawer full of phones',
        'Bugs appear only on certain devices or system versions',
        'You ship the same features on Android and iOS and test everything twice',
        'An app update cannot be rolled back easily, so mistakes are expensive',
      ],
    },
    deliverables: [
      {
        title: 'The right tool for your app',
        text: 'Appium for shared Android and iOS tests, Espresso or XCUITest where native speed matters, and Playwright for mobile web.',
      },
      {
        title: 'A device plan',
        text: 'A short list of devices and system versions based on your own user data, instead of an attempt to cover everything.',
      },
      {
        title: 'Mobile-specific checks',
        text: 'Permissions, notifications, deep links, rotation, interrupted sessions, upgrades from the previous version and weak or lost connections.',
      },
      {
        title: 'Automation in CI',
        text: 'Quick tests on emulators for each change, and a wider run on real devices before release, with video, logs and screenshots.',
      },
    ],
    approach: {
      title: 'Emulators for speed, real devices for confidence',
      paragraphs: [
        'Running every test on every phone is slow and costly. We put most checks on emulators and simulators, where feedback is fast, and keep real devices for what only they can show: performance, cameras, biometrics and manufacturer differences.',
        'Tests find elements by accessibility ID wherever possible. One test can then often serve both platforms, and your app becomes easier to use with a screen reader as well. Where the IDs are missing, we agree them with your developers early.',
        'Business rules are tested through the API, not by tapping through screens. This keeps the mobile suite small, and a small suite is one that people keep running.',
      ],
    },
    evidence: [],
    faqs: [
      {
        q: 'Can one test suite cover both Android and iOS?',
        a: 'Often, yes. With Appium the test logic can be shared, while the parts that differ between platforms are kept separate. If the two apps behave very differently, two smaller suites can be easier to maintain.',
      },
      {
        q: 'Do we need to buy test devices?',
        a: 'Not usually. Emulators and simulators cover most checks, and a cloud device service can provide real phones when you need them. We help you choose one and keep the number of paid minutes down.',
      },
      {
        q: 'Do you test React Native and Flutter apps?',
        a: 'Yes. Both can be automated, but the best tool depends on how the app exposes its elements. We try this on a few of your screens before recommending an approach.',
      },
      {
        q: 'Can mobile tests run in our CI pipeline?',
        a: 'Yes. Android tests run on Linux or macOS build machines, and iOS tests need macOS. A short set runs on every change, and the full set runs overnight or before a release.',
      },
    ],
    related: ['api-testing', 'playwright-test-automation'],
  },
  {
    slug: 'ai-agent-testing',
    group: 'ai-testing',
    name: 'AI agent testing',
    summary:
      'Automated tests for what your agent does as well as what it says: tool calls, multi-step tasks, failures, attacks and cost.',
    title: 'AI Agent Testing Services & Automation | Software Mistry',
    description:
      'AI agent testing: automated checks of tool calls, multi-step tasks, error recovery, prompt injection, cost and regressions, running in your CI pipeline.',
    h1: 'AI agent testing: check what it does, not only what it says.',
    intro:
      'An agent can give a perfect answer after doing the wrong thing. We test the whole path: which tools it called, with what values, in what order, what it did when something failed and when it stopped.',
    fit: {
      title: 'This is for you if',
      items: [
        'Your agent works in demos and surprises you in real use',
        'It can change data, send messages or call paid services',
        'A change of prompt, tool or model means days of manual re-testing',
        'You cannot explain why it did what it did last Tuesday',
      ],
    },
    deliverables: [
      {
        title: 'Tool-call tests',
        text: 'The right tool, the right values and the right order, and no call at all when none is needed.',
      },
      {
        title: 'End-to-end task tests',
        text: 'Complete tasks in a safe test environment, judged by the final state of the system as well as the final message.',
      },
      {
        title: 'Failure and attack tests',
        text: 'Timeouts, empty results, wrong data, prompt injection and requests beyond the user’s permissions.',
      },
      {
        title: 'Automated regression runs',
        text: 'Success rate, steps, time and cost are tracked for each version, with limits that stop a bad change from being released.',
      },
    ],
    approach: {
      title: 'How agent tests are automated',
      paragraphs: [
        'We test in layers. Each tool is tested first as ordinary code. The agent loop is then tested with scripted model replies, which is fast, free and repeatable, and lets us rehearse a model that makes a mistake or obeys an attack. Finally, the real model runs complete tasks in a sandbox.',
        'The first two layers run on every change. The last one costs money and varies from run to run, so it runs on a schedule and before releases, with each task repeated several times and reported as a success rate.',
        'Every run keeps a record of its steps. When a task fails, you can see whether the model chose badly, a tool returned the wrong thing or the instructions were unclear.',
      ],
    },
    evidence: [
      {
        name: 'Data analyst agent',
        text: 'Tested for unsafe requests as well as correct answers: attempts to change or delete data must be blocked even if the model sends them.',
      },
      {
        name: 'Inbox assistant',
        text: 'Includes a test with a simulated model that obeys a hostile email, to prove that the rest of the system still holds.',
      },
    ],
    evidenceNote:
      'These examples come from our own open-source agents. Their published results use a labelled demo mode, not a live model.',
    faqs: [
      {
        q: 'How is testing an AI agent different from testing a chatbot?',
        a: 'A chatbot is judged by its reply. An agent also acts, so its tool calls, side effects, number of steps and behaviour after an error have to be tested too. A good final message can hide a wrong action.',
      },
      {
        q: 'How can you test something that behaves differently each time?',
        a: 'By checking outcomes and rules instead of exact wording, and by running each task several times. Some rules must hold every time, such as never acting without permission. Others are measured as a success rate.',
      },
      {
        q: 'Can you test an agent that we or another supplier built?',
        a: 'Yes. We need a test environment, a way to start tasks and, ideally, access to the record of its steps. It does not matter which framework or model it uses.',
      },
      {
        q: 'What is the difference between agent testing and agent validation?',
        a: 'Testing looks for faults while the agent is being built and changed, and it runs all the time. Validation asks whether the finished agent is fit for its purpose and safe to put to work, and it ends with a decision.',
      },
    ],
    related: ['ai-agent-validation', 'ai-model-testing'],
  },
  {
    slug: 'ai-agent-validation',
    group: 'ai-testing',
    name: 'AI agent validation',
    summary:
      'An independent check that your agent meets its requirements and is ready for real users, ending in clear evidence and a go or no-go recommendation.',
    title: 'AI Agent Validation Before Launch | Software Mistry',
    description:
      'AI agent validation: an independent check against your business rules, permissions and risks, with evidence and a go or no-go recommendation before launch.',
    h1: 'AI agent validation: is it ready for real users?',
    intro:
      'Before an agent meets your customers, staff or data, somebody should confirm that it does the job it was bought or built for, within the rules you set. We check it against your requirements and give you evidence to base the decision on.',
    fit: {
      title: 'This is for you if',
      items: [
        'You are about to launch an agent, or to give it more freedom',
        'You are choosing between suppliers and need a fair comparison',
        'Management, customers or auditors want proof, not a demo',
        'The team that built the agent is also the only one that has checked it',
      ],
    },
    deliverables: [
      {
        title: 'Acceptance criteria',
        text: 'Your business rules and risks, turned into statements that can be checked and agreed before testing begins.',
      },
      {
        title: 'Permission and approval checks',
        text: 'Confirmation that the agent reaches only what it should, and that consequential actions really do wait for a person.',
      },
      {
        title: 'Realistic scenarios',
        text: 'Trials based on your real work, reviewed by people who know it, including unusual and hostile situations.',
      },
      {
        title: 'A validation report',
        text: 'What was checked, what passed, what did not, the remaining risks and a recommendation: go, go with limits, or not yet.',
      },
    ],
    approach: {
      title: 'From requirements to a decision',
      paragraphs: [
        'We begin with the question “what would make this agent unacceptable?” The answers become acceptance criteria, each with a threshold. Agreeing them first matters, because it is easy to accept a weak result once you have seen it.',
        'We then run the scenarios, with people reviewing a sample of the results. Where a launch carries risk, we suggest stages: first the agent only makes suggestions, then it acts with approval, then it acts alone on low-risk work.',
        'Validation should not be a one-time event. We automate the criteria wherever we can, so the same checks run again when the model, the prompt or your rules change.',
      ],
    },
    evidence: [
      {
        name: 'Meeting notes agent',
        text: 'Shows acceptance rules as automated gates. For example, the number of invented owners shown as verified must be zero, or the build fails.',
      },
    ],
    evidenceNote:
      'This example is one of our own open-source agents, and its published results use a labelled demo mode, not a live model.',
    faqs: [
      {
        q: 'What does AI agent validation include?',
        a: 'It includes agreed acceptance criteria, checks of accuracy, permissions, approvals and safety, realistic scenarios with human review, and a report with the remaining risks and a recommendation.',
      },
      {
        q: 'Do you certify AI agents for regulations such as the EU AI Act?',
        a: 'No. We are not a certification body and do not give legal advice. Our report is technical evidence that your compliance or legal team can use in their own assessment.',
      },
      {
        q: 'When should validation happen?',
        a: 'Before launch, before giving the agent more access or independence, and after major changes such as a new model. Agree the criteria at the start of the project, so the team builds towards them.',
      },
      {
        q: 'Can you validate an agent that you built yourselves?',
        a: 'We test everything we build, but that is not independent. For a high-risk agent, we recommend that your own team or another party takes part in the final validation.',
      },
    ],
    related: ['ai-agent-testing', 'llm-evaluation'],
  },
  {
    slug: 'ai-model-testing',
    group: 'ai-testing',
    name: 'AI model testing',
    summary:
      'Compare and test AI models on your own data: quality, robustness, fairness, speed and cost, with automated checks for every new version.',
    title: 'AI Model Testing Services & Automation | Software Mistry',
    description:
      'AI model testing for LLMs and machine-learning models: accuracy, robustness, bias, speed and cost on your own data, automated for every new version.',
    h1: 'AI model testing on your data, not on a leaderboard.',
    intro:
      'Public benchmarks show how a model does on somebody else’s questions. We test language models and machine-learning models on your own cases, so you can choose one with evidence and notice when a new version changes its behaviour.',
    fit: {
      title: 'This is for you if',
      items: [
        'You are choosing a model and every supplier claims to be the best',
        'A model you depend on is being updated or retired',
        'You want to know if a smaller, cheaper model is good enough',
        'Your own trained model was accurate at launch, and you are not sure about today',
      ],
    },
    deliverables: [
      {
        title: 'A test set that is yours',
        text: 'Examples from your own work with agreed correct answers, checked for mistakes and kept separate from any training data.',
      },
      {
        title: 'Side-by-side comparison',
        text: 'Quality, response time and cost for each candidate on the same cases, with a margin of error, so small differences are not over-read.',
      },
      {
        title: 'Robustness and fairness',
        text: 'Results with typing errors, unusual input and different languages, and a comparison between groups of users where it matters.',
      },
      {
        title: 'Automated version checks',
        text: 'The same tests run for each new model version and on a schedule, with an alert when results fall below your limit.',
      },
    ],
    approach: {
      title: 'What we measure, and how it is automated',
      paragraphs: [
        'The measure depends on the job. For a model that sorts or predicts, we look at which mistakes it makes, because missing a fraud case and flagging an honest customer do not cost the same. For a language model, we check facts, format and instructions in code, and use human or calibrated AI grading for the rest.',
        'An overall score can hide a weak spot, so results are broken down by type of case, language or customer group. This is often where the real decision is made.',
        'The test set, the scoring and the limits are then put in your pipeline. Moving to a new model becomes a routine comparison that takes a test run and a review, not a leap of faith.',
      ],
    },
    evidence: [
      {
        name: 'LLM Eval Framework',
        text: 'Shows the method: shared test cases, scoring in code, a judge compared with human labels, intervals on every rate and limits that pass or fail the build.',
      },
    ],
    evidenceNote:
      'The published report uses a labelled simulation with deliberate mistakes. Its scores do not measure a real model.',
    faqs: [
      {
        q: 'What is the difference between model testing and LLM evaluation?',
        a: 'Model testing looks at the model itself: which one to use, and whether a new version is better or worse. LLM evaluation looks at your complete feature, including prompts, documents and safety rules. A good model can still sit inside a poor feature.',
      },
      {
        q: 'Can you test machine-learning models that are not LLMs?',
        a: 'Yes, for common tasks such as classification, prediction and ranking. We test data quality, accuracy by group, robustness and changes over time. For specialist fields such as medical imaging, an expert in that field is needed as well.',
      },
      {
        q: 'What is model drift?',
        a: 'It is a gradual loss of quality because the world has moved on from the data the model learned from. New products, prices or customer habits can all cause it. Regular tests on recent, labelled examples show it early.',
      },
      {
        q: 'How much data do we need to start?',
        a: 'Around 50 to 100 carefully chosen examples are enough for a first comparison of language models. Detecting small differences, or comparing groups of users, needs more. We can help you collect and label them.',
      },
    ],
    related: ['llm-evaluation', 'ai-agent-testing'],
  },
  {
    slug: 'mcp-server-development',
    group: 'build',
    name: 'MCP server development',
    summary:
      'Connect AI assistants to your own systems through the Model Context Protocol, with narrow tools, permissions and a record of every call.',
    title: 'MCP Server Development Services | Software Mistry',
    description:
      'MCP server development: connect Claude, ChatGPT and other AI assistants to your databases, APIs and internal tools, with permissions, tests and audit logs.',
    h1: 'MCP servers that connect AI to your systems, safely.',
    intro:
      'The Model Context Protocol (MCP) is an open standard that lets AI assistants use outside tools and data. We build the server in between: it gives the assistant exactly what it needs from your systems, and nothing more.',
    fit: {
      title: 'This is for you if',
      items: [
        'Staff copy data between your systems and an AI assistant all day',
        'You want your product to work inside the AI tools your customers use',
        'You have built a separate connection for every AI tool, and maintain them all',
        'You use MCP servers from other people and are not sure they are safe',
      ],
    },
    deliverables: [
      {
        title: 'Well-designed tools',
        text: 'A small set of clearly described actions based on real tasks, not a copy of your entire API, so the model picks the right one.',
      },
      {
        title: 'Access control',
        text: 'Each user sees only what they are allowed to see. Reading and writing are separate, and risky actions ask for approval.',
      },
      {
        title: 'Tests',
        text: 'Every tool is tested as ordinary code, then with a model, to check that it is chosen and used correctly.',
      },
      {
        title: 'Deployment and records',
        text: 'Running on a desktop or as a shared service, with logs that show who asked for what, and when.',
      },
    ],
    approach: {
      title: 'Design for the task, not for the API',
      paragraphs: [
        'The common mistake is to turn every API endpoint into a tool. The model then has to choose between eighty similar options, and often chooses badly. We start with the questions and jobs people really have, and design a few tools around those.',
        'Results are kept short and clear, because everything a tool returns uses up the model’s attention and your budget. Error messages explain what to do next, so the model can correct itself.',
        'Whatever a tool returns may contain text written by a stranger. We treat it as untrusted and keep permissions on the server side, where a clever message cannot change them.',
      ],
    },
    evidence: [
      {
        name: 'Data analyst agent',
        text: 'Not an MCP server, but the same design principle in public code: four narrow tools over a database that cannot be changed, with a record of every call.',
      },
    ],
    faqs: [
      {
        q: 'What is an MCP server?',
        a: 'It is a small program that offers tools and data to AI applications in a standard format, the Model Context Protocol. An assistant that supports MCP can use it without a custom integration.',
      },
      {
        q: 'Which AI assistants work with MCP?',
        a: 'MCP is an open standard supported by many AI products, including Claude and ChatGPT, and by a growing number of developer tools. Support for particular features differs, so we test with the ones you plan to use.',
      },
      {
        q: 'Do we need MCP, or is a normal API enough?',
        a: 'If one application of your own uses one system, direct function calls are simpler. MCP is worth it when several AI tools need the same access, or when your customers want to connect their own assistants.',
      },
      {
        q: 'Is MCP secure?',
        a: 'The protocol can be used safely, but safety depends on the server: its permissions, how it handles logins and what its tools can do. Review third-party servers as carefully as any other software with access to your data.',
      },
    ],
    related: ['ai-agent-development', 'ai-agent-security-testing'],
  },
  {
    slug: 'multi-agent-workflow-automation',
    group: 'build',
    name: 'Multi-agent workflow automation',
    summary:
      'Business processes automated from start to finish, with specialised agents for the steps that need judgement and plain code for the rest.',
    title: 'Multi-Agent Workflow Automation | Software Mistry',
    description:
      'Multi-agent systems and AI workflow automation: specialised agents, clear hand-offs, human approval and cost limits for processes that span several steps.',
    h1: 'Multi-agent workflows for processes with many steps.',
    intro:
      'Some work is too broad for one agent: read a request, check it against policy, look up the account, prepare a reply, get approval, update the system. We split it into clear steps, each with the right tool for the job.',
    fit: {
      title: 'This is for you if',
      items: [
        'A process passes between several people or systems before it is finished',
        'A single agent has grown too many tools and instructions to be reliable',
        'Work arrives in different forms and needs sorting before it can be handled',
        'You tried several agents together, and they were slow, costly or went in circles',
      ],
    },
    deliverables: [
      {
        title: 'A process map',
        text: 'Each step, its input, its result and who is responsible, and an honest view of which steps need AI at all.',
      },
      {
        title: 'Specialised agents',
        text: 'Each with a short brief, only the tools it needs and an output that the next step can check.',
      },
      {
        title: 'Reliable coordination',
        text: 'Progress is saved, failed steps can be retried without repeating the finished ones, and people are asked at the right moments.',
      },
      {
        title: 'Limits and visibility',
        text: 'Caps on steps, time and cost, and a timeline of every case, so you can see where the work is.',
      },
    ],
    approach: {
      title: 'Start with one agent, add more only with a reason',
      paragraphs: [
        'More agents mean more model calls, more waiting and more places for a misunderstanding. So we first try the simplest version that could work: a fixed workflow with a model in one or two steps.',
        'Separate agents are worth it in three cases: when work can be done in parallel, when steps need different permissions, or when one should check another with fresh eyes. We measure the result against the simpler version, and keep it only if it wins.',
        'Hand-offs are structured data that code can check, not free conversation between agents. This makes the process easier to test and stops one mistake from spreading unnoticed.',
      ],
    },
    evidence: [
      {
        name: 'Meeting notes agent',
        text: 'A small workflow in public code: split a long transcript, process the parts, merge the results, then verify each item against the source.',
      },
      {
        name: 'Inbox assistant',
        text: 'A pipeline that mixes code and AI: parse, safety scan, model, validation and safety checks, with a person sending the final reply.',
      },
    ],
    faqs: [
      {
        q: 'What is a multi-agent system?',
        a: 'It is a system in which several AI agents, each with its own role and tools, work on parts of the same task. Usually one part coordinates the work and combines the results.',
      },
      {
        q: 'Is a multi-agent system better than a single agent?',
        a: 'Not automatically. It can help with broad tasks that can be split, but it normally costs more and is harder to test. Many business processes do well with a fixed workflow and one agent.',
      },
      {
        q: 'Which processes are good candidates?',
        a: 'Frequent processes with clear results and some judgement in the middle: sorting support requests, checking invoices, handling applications or preparing reports. Rare processes, or those with no agreed rules, are poor candidates.',
      },
      {
        q: 'Can it work with the tools we already use?',
        a: 'Usually, yes. If a system has an API, an export or a database we may use, it can be connected. If not, browser automation is sometimes an option, though it needs more maintenance.',
      },
    ],
    related: ['ai-agent-development', 'ai-agent-monitoring'],
  },
  {
    slug: 'ai-agent-security-testing',
    group: 'ai-testing',
    name: 'AI agent security testing',
    summary:
      'Controlled attacks on your own AI agent, such as prompt injection, data leaks and misuse of tools, with fixes and tests that stay in your CI.',
    title: 'AI Agent Security Testing & Red Teaming | Software Mistry',
    description:
      'AI agent security testing: prompt injection, data leaks, excess permissions and tool misuse, guided by the OWASP lists, with fixes and repeatable tests.',
    h1: 'AI agent security testing, before somebody else does it.',
    intro:
      'An agent reads what strangers write and holds keys to your systems. That is a new kind of risk. With your permission and in a test environment, we try to make your agent misbehave, then help you close the gaps.',
    fit: {
      title: 'This is for you if',
      items: [
        'Your agent reads emails, web pages, tickets or uploaded files',
        'It can reach customer data or act on somebody’s behalf',
        'It uses plugins or MCP servers made by others',
        'A customer’s security questionnaire now has a section about AI',
      ],
    },
    deliverables: [
      {
        title: 'A risk map',
        text: 'What the agent can read, what it can do, where untrusted text comes in, and the worst realistic result of each combination.',
      },
      {
        title: 'Controlled attacks',
        text: 'Direct and hidden prompt injection, attempts to extract private data, misuse of tools, and requests that go beyond the user’s rights.',
      },
      {
        title: 'Practical fixes',
        text: 'Findings ordered by risk, with changes to design and permissions first, because wording in a prompt is the weakest defence.',
      },
      {
        title: 'Tests that stay',
        text: 'Each successful attack becomes an automated test, so the same hole cannot quietly open again.',
      },
    ],
    approach: {
      title: 'Assume the model can be fooled',
      paragraphs: [
        'No model resists every attack, so “can it be tricked?” is only the first question. The more important one is: what happens when it is? If a fooled agent can read only one record and send nothing, the damage is small.',
        'That is why we test the system around the model: permissions, approvals, isolation and logs. We also replace the model with a scripted one that obeys the attacker completely, which shows whether the other defences hold on their own.',
        'We use the OWASP Top 10 for LLM Applications and the OWASP Top 10 for Agentic Applications as checklists, together with threats specific to your business. Everything is agreed in writing before we start.',
      ],
    },
    evidence: [
      {
        name: 'Inbox assistant',
        text: 'Designed for hostile input: hidden text, fake system messages and phishing are part of its test set, and it has no way to send mail.',
      },
      {
        name: 'Data analyst agent',
        text: 'Attempts to change or delete data are blocked in four separate layers, each with its own tests.',
      },
    ],
    evidenceNote:
      'These are our own open-source agents, tested mainly in a labelled demo mode with simulated and scripted models.',
    faqs: [
      {
        q: 'What is prompt injection?',
        a: 'It is an attack that hides instructions in text an AI reads, such as an email or a web page, so that the AI follows the attacker instead of the user. It cannot be fully prevented by a prompt, so the damage has to be limited by design.',
      },
      {
        q: 'Is this the same as a penetration test?',
        a: 'No. It covers the AI agent, its tools and its permissions. It does not replace a penetration test of your network, servers and application, which a specialist security company should do.',
      },
      {
        q: 'Will you test our live system?',
        a: 'We prefer a test environment with invented data. If something can only be checked in the live system, the exact steps, time and limits are agreed in writing first.',
      },
      {
        q: 'Can you guarantee that our agent is secure afterwards?',
        a: 'No, and nobody honestly can. Testing finds and fixes real weaknesses and shows what remains. New attacks appear all the time, which is why the tests should keep running.',
      },
    ],
    related: ['ai-agent-validation', 'ai-agent-monitoring'],
  },
  {
    slug: 'ai-agent-monitoring',
    group: 'ai-testing',
    name: 'AI agent monitoring & governance',
    summary:
      'See what your AI agents do in production, what they cost and when quality falls, with clear ownership and records you can show to others.',
    title: 'AI Agent Monitoring & Observability | Software Mistry',
    description:
      'AI agent monitoring and governance: traces of every step, quality checks on live traffic, cost alerts, an agent inventory and audit records you can share.',
    h1: 'AI agent monitoring: know what your agents are doing.',
    intro:
      'An agent can fail without an error message. It answers politely, and wrongly, for weeks. We add the records, checks and alerts that show you what is happening, and help you decide who is responsible for what.',
    fit: {
      title: 'This is for you if',
      items: [
        'You hear about bad answers from customers, not from your own systems',
        'The monthly AI bill is a surprise',
        'Several teams have built agents, and nobody has a complete list',
        'You need to show what an agent did, and who approved it',
      ],
    },
    deliverables: [
      {
        title: 'Step-by-step traces',
        text: 'The request, each model and tool call, time, cost and result, connected, so that one bad answer can be explained.',
      },
      {
        title: 'Quality checks on live traffic',
        text: 'Automatic checks on a sample of real conversations, with the doubtful ones sent to a person for review.',
      },
      {
        title: 'Useful alerts',
        text: 'For cost, failures, unusual tool use and falling quality, with thresholds that will not be ignored after a week.',
      },
      {
        title: 'Simple governance',
        text: 'A list of your agents with an owner, purpose, access and risk level for each, and rules for approval and change.',
      },
    ],
    approach: {
      title: 'Watch the outcome, not only the server',
      paragraphs: [
        'Ordinary monitoring says whether the system is running. For an agent, you also need to know whether it is right. We agree a few signals that matter to your business, such as tasks finished without help, answers corrected by a person, or cost for each finished task.',
        'Traces can contain personal data. What is recorded, what is masked, who may see it and how long it is kept are decided before anything is switched on.',
        'Failures found in production go back into your test set. Over time, your tests begin to look like your real users. We use open standards such as OpenTelemetry where we can, so that you can change tools later.',
      ],
    },
    evidence: [
      {
        name: 'Data analyst agent',
        text: 'Every answer comes with an audit trail in public code: each tool call, its input, its result and the time it took.',
      },
    ],
    faqs: [
      {
        q: 'What is AI agent observability?',
        a: 'It is the ability to see and explain what an agent did: which steps it took, which tools and data it used, what it cost and why it gave a certain answer. It builds on traces, quality checks and alerts.',
      },
      {
        q: 'Which monitoring tools do you use?',
        a: 'We start with what you have. Many existing monitoring tools accept OpenTelemetry data, and there are specialised tools for AI, some of them open source. The choice depends on your data rules and budget.',
      },
      {
        q: 'Does monitoring replace testing before release?',
        a: 'No. Testing prevents known problems from reaching users, and monitoring finds the ones nobody expected. Each makes the other better.',
      },
      {
        q: 'We have only one agent. Do we need governance?',
        a: 'A single page is enough: who owns it, what it may do, what needs approval and how to switch it off. It is much easier to start with one agent than with twenty.',
      },
    ],
    related: ['ai-agent-security-testing', 'ai-agent-validation'],
  },
];

export const servicePath = (slug: string) => `/services/${slug}/`;
