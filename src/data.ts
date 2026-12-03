// Client names are anonymised except Zone, which Deborah has approved naming.

export const highlights = [
  { value: '5+', label: 'years testing fintech, legal, HR, e-commerce & e-learning products' },
  { value: '1,300+', label: 'test cases authored' },
  { value: '90%+', label: 'cut in manual regression effort' },
  { value: '3 + 8', label: 'QA interns mentored + trainee engineers taught' },
];

export const otherProjects = [
  {
    title: 'Cross-border remittance platform',
    body: 'Validated cross-border transactions with structured test plans and Swagger-based comparison of documented vs. live API behaviour. Built an automated suite of 300+ scenarios, ran JMeter performance and stress tests under concurrent load, and tracked 50+ critical defects to closure.',
    stack: ['Swagger', 'JMeter', 'API automation'],
  },
  {
    title: 'Enterprise HR platform',
    body: 'Led QA end to end across 9 enterprise modules, including Payroll, Recruitment, Performance and E-Learning. Wrote 1,300+ test cases and mapped every requirement to a scenario, with a fully passing RTM required before each release. No critical module failures at go-live.',
    stack: ['Test planning', 'RTM', 'UAT'],
  },
  {
    title: 'Multi-role marketplace',
    body: 'Tested a marketplace across web, iOS and Android for four user groups (buyers, vendors, dispatch riders and admins), confirming each role saw and could do only what it should on every platform.',
    stack: ['Web', 'iOS', 'Android', 'Access control'],
  },
  {
    title: 'E-learning app',
    body: 'Built an end-to-end Cypress suite covering student and instructor workflows, with no critical failures in UAT.',
    stack: ['Cypress', 'E2E'],
  },
];

export const experience = [
  {
    role: 'QA Internship Mentor & QA Automation Tutor',
    org: 'Quales Consulting (Contract)',
    period: 'Sep 2026 – Nov 2026',
    points: [
      'Mentored 3 QA interns end to end on a live fintech web app, from test planning to automation.',
      'Taught a cohort of 8 trainee QA engineers: JavaScript, Postman, Playwright, Git, GitHub Actions and AI in testing.',
    ],
  },
  {
    role: 'QA Automation Engineer',
    org: 'Zone, via Quales Consulting',
    period: 'Dec 2024 – Oct 2026',
    points: [
      'Shipped the ZonePay Wallet with zero critical post-release defects.',
      'Automated P2P transfers, wallet payment links and PTSP self-onboarding; tested intrabank/interbank routes and partner-bank credit processors.',
      'Sole tester on flexible settlement; verified settlement amounts for every participating bank.',
      '~60% more automated coverage across payment flows; 40%+ less API regression effort.',
      'Debugged failures in Kubernetes and engineered failure/recovery scenarios on demand.',
    ],
    link: '/work/payments-wallet',
  },
  {
    role: 'QA Engineer',
    org: 'Nerd Bug (Contract)',
    period: 'Nov 2025 – Feb 2026',
    points: [
      '85% defect resolution rate on a legal workflow platform through shift-left testing.',
      'Playwright smoke & sanity suite on every push; multi-role marketplace testing across web, iOS and Android.',
    ],
    link: '/work/legal-workflow-platform',
  },
  {
    role: 'QA Engineer',
    org: 'Quales Consulting',
    period: 'Aug 2021 – Dec 2024',
    points: [
      '90%+ cut in manual regression on a fintech banking platform with a Playwright strategy.',
      'Led QA for an enterprise HR platform: 9 modules, 1,300+ test cases, full RTM traceability.',
    ],
    link: '/work/cardless-banking-e2e',
  },
];

export const skills = [
  {
    group: 'Automation & API',
    items: ['Playwright', 'Cypress', 'Rest Assured', 'Postman', 'Newman', 'Swagger', 'JMeter'],
  },
  {
    group: 'Below the UI',
    items: ['SQL & data-integrity checks', 'Service log analysis', 'Kafka message inspection', 'Kubernetes (kubectl, Helm)', 'Linux CLI'],
  },
  {
    group: 'Languages & CI/CD',
    items: ['JavaScript', 'TypeScript', 'Python', 'GitHub Actions', 'Bitbucket Pipelines', 'ESLint quality gates', 'Git'],
  },
  {
    group: 'AI-assisted QA',
    items: ['Test generation', 'Failure analysis', 'Evidence collection', 'Release reporting', 'Validating AI output', 'Agentic AI in testing'],
  },
  {
    group: 'Testing types',
    items: ['Functional', 'Regression', 'E2E', 'Integration', 'Exploratory', 'Performance & load', 'Mobile (iOS & Android)', 'UAT'],
  },
  {
    group: 'Documentation',
    items: ['Test strategy & plans', 'Test case design', 'RTM traceability', 'Defect reports & severity', 'Coverage reporting'],
  },
];

export const principles = [
  {
    title: 'Check the data, not just the screen',
    body: 'A green "Success" toast proves nothing. I confirm outcomes in the database, the service logs and the message queue, which is where most of the defects worth finding actually live.',
  },
  {
    title: 'Make failure happen on purpose',
    body: 'Timeouts, retries, duplicate submissions, a service going down mid-transaction: I create these conditions deliberately instead of hoping production never sees them.',
  },
  {
    title: 'Write bugs people can fix',
    body: 'Clear repro steps, expected vs. actual, evidence and an honest severity. A developer should be able to fix the issue without coming back to ask me anything.',
  },
  {
    title: 'Automate what earns its keep',
    body: 'Suites run in CI on every pull request, are linted like production code, and are organised so a failure points straight at the journey that broke.',
  },
];
