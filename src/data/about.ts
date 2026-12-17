export const story = [
  'Software Mistry is a founder-led software company from Pune, India. We build web apps, APIs and AI agents, and the automated tests that prove they work.',
  '“Mistry” is the word for a master craftsman: the person you call when something has to be built properly. That is the standard we hold our software to. It should do its job, be easy to maintain and hold up under pressure.',
  'We are small on purpose. The person you speak to on the first call is the person responsible for the engineering, so nothing is lost between a sales team and a delivery team.',
];

export const bio = [
  'Mayur Mistry is a software and test architect with 15 years of engineering across satellite content delivery, cloud security at global scale and enterprise AI.',
  'In that time Mayur has architected an AI-powered browser automation capability for an enterprise AI platform, built a test automation tool driven by natural language, and led a team of 8 engineers. Mayur leads every Software Mistry project.',
];

export interface Role {
  role: string;
  org: string;
  period: string;
  points: string[];
}

/** Background with employers deliberately described generically. */
export const background: Role[] = [
  {
    role: 'Sr. Principal QA Engineer',
    org: 'Enterprise AI orchestration platform',
    period: '2022 – present',
    points: [
      'Architected AI browser automation: natural-language prompts, element resolution from ARIA snapshots, self-healing selectors and dynamic UI such as modals, built on Playwright, MCP and ActiveMQ Artemis.',
      'Built an NLP-driven test automation tool that runs natural-language test cases through Playwright.',
      'Led and mentored a team of 8 engineers; customer-facing requirements discovery and demos.',
    ],
  },
  {
    role: 'Lead → Sr. Principal QA Engineer',
    org: 'Global cloud-security SaaS company',
    period: '2014 – 2022',
    points: [
      'Built and scaled automation frameworks for microservices and APIs across multiple product lines.',
      'Validated distributed backend systems built on Kafka, Redis and workflow orchestration.',
    ],
  },
  {
    role: 'QA Engineer / Developer',
    org: 'Digital cinema distribution company',
    period: '2011 – 2014',
    points: [
      'Satellite-based content delivery and transmission management: multicast server applications and production release validation.',
    ],
  },
];

export const education =
  'Master of Computer Applications (MCA), Veer Narmad South Gujarat University, 2011';

export const skillGroups = [
  {
    area: 'Languages',
    items: ['TypeScript', 'JavaScript / Node.js', 'Python', 'Java', 'PHP', 'Shell'],
  },
  {
    area: 'Testing',
    items: ['Playwright', 'Robot Framework', 'pytest', 'Selenium', 'Accessibility (axe)', 'Allure'],
  },
  { area: 'AI', items: ['Claude API', 'MCP', 'AI agents', 'LLM evaluation', 'NLP integration'] },
  {
    area: 'Platforms',
    items: ['REST APIs', 'Microservices', 'Kafka', 'Redis', 'ActiveMQ Artemis', 'Protobuf'],
  },
  { area: 'Delivery', items: ['GitHub Actions', 'Docker', 'Git', 'Linux', 'Agile / Scrum'] },
  { area: 'Data', items: ['PostgreSQL', 'MySQL', 'Oracle', 'MSSQL'] },
];

/** Topics for Person.knowsAbout in structured data. */
export const knowsAbout = [
  'Software development',
  'Test automation',
  'Quality engineering',
  'Playwright',
  'Robot Framework',
  'TypeScript',
  'Python',
  'AI agents',
  'Model Context Protocol (MCP)',
  'LLM evaluation',
  'CI/CD',
];
