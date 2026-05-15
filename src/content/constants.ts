export type VelocityStep = {
  id: string
  day: string
  title: string
  description: string
}

export type TechCard = {
  id: string
  title: string
  subtitle: string
  bullets: string[]
}

export type PortfolioItem = {
  id: string
  title: string
  summary: string
  tags: string[]
  outcome: string
}

export const BRAND = {
  name: 'Zenith Tech Hub',
  tagline: 'Speed without compromising quality.',
  primaryCta: 'Get a 4-Week Sprint Plan',
}

export const NAV_LINKS: Array<
  | { type: 'section'; label: string; hash: `#${string}` }
  | { type: 'route'; label: string; path: `/${string}` }
> = [
  { type: 'section', label: 'Velocity Steps', hash: '#velocity' },
  { type: 'section', label: 'Tech Stack', hash: '#stack' },
  { type: 'section', label: 'MVPs', hash: '#portfolio' },
  { type: 'section', label: 'Contact', hash: '#contact' },
]

export const VELOCITY_STEPS: VelocityStep[] = [
  {
    id: 'day-1',
    day: 'Day 1',
    title: 'Blueprint & Architecture',
    description:
      'Clarify scope, define the data model, and set a production-minded foundation for fast iteration.',
  },
  {
    id: 'day-3',
    day: 'Day 3',
    title: 'Core Logic & UI',
    description:
      'Rapid development of primary flows with pixel-perfect UI and clean, testable structure.',
  },
  {
    id: 'day-7',
    day: 'Day 7',
    title: 'Deployment & Handoff',
    description:
      'Final QA, performance tuning, and a clean handoff path for future .NET 8 APIs and SQL.',
  },
]

export const TECH_STACK: TechCard[] = [
  {
    id: 'dotnet',
    title: '.NET 8',
    subtitle: 'Modern backend foundation',
    bullets: [
      'Fast APIs with clean architecture',
      'Ready for auth, background jobs, and integrations',
      'Production patterns from day one',
    ],
  },
  {
    id: 'node',
    title: 'Node.js',
    subtitle: 'Fast iteration backend',
    bullets: [
      'Great for prototypes and internal tools',
      'Huge ecosystem for integrations and automation',
      'Pairs well with TypeScript end-to-end',
    ],
  },
  {
    id: 'react',
    title: 'React',
    subtitle: 'Speed-first UI delivery',
    bullets: [
      'Component-driven build for rapid change',
      'Typed, maintainable UI structure',
      'Great DX for iteration during the sprint',
    ],
  },
  {
    id: 'react-native',
    title: 'React Native',
    subtitle: 'Mobile delivery without waste',
    bullets: [
      'Ship iOS and Android from one codebase',
      'Reuse product logic and UI patterns',
      'Ideal for MVPs that need mobile early',
    ],
  },
  {
    id: 'angular',
    title: 'Angular',
    subtitle: 'Structured UI for complex apps',
    bullets: [
      'Strong conventions for large teams',
      'Great for enterprise-grade dashboards',
      'Predictable architecture for long-lived products',
    ],
  },
  {
    id: 'sql',
    title: 'SQL',
    subtitle: 'Reliable data modeling',
    bullets: [
      'Clear entities and relationships',
      'Optimized queries where it matters',
      'Designed for scale without overengineering',
    ],
  },
  {
    id: 'mongo',
    title: 'MongoDB',
    subtitle: 'Flexible data for fast shipping',
    bullets: [
      'Great for evolving schemas in early stages',
      'Fast iteration on document-based models',
      'Solid fit for event and content workloads',
    ],
  },
  {
    id: 'vectordb',
    title: 'Vector DB',
    subtitle: 'Search + AI-ready retrieval',
    bullets: [
      'Semantic search over product knowledge',
      'RAG foundations for AI features',
      'Designed for relevance and speed at scale',
    ],
  },
]

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'mvp-1',
    title: 'LegalSaaSIndia',
    summary:
      'A diary for advocates to track hearings, payment records, case history, and get alerts on WhatsApp and Gmail.',
    tags: ['Legal', 'SaaS', 'WhatsApp'],
    outcome: 'Fewer missed dates with a searchable case timeline and reliable reminders.',
  },
  {
    id: 'mvp-2',
    title: 'Internal SaaS Tool',
    summary:
      'A focused SaaS tool that replaced spreadsheets with a role-based workflow and auditability.',
    tags: ['SaaS', 'Workflow', '.NET'],
    outcome: 'Faster operations and fewer manual errors in week one.',
  },
  {
    id: 'mvp-3',
    title: 'Doctor Appointment SaaS',
    summary:
      'A SaaS product for booking appointments with alerts and booking from WhatsApp, while managing doctors and patients from one place.',
    tags: ['Healthcare', 'SaaS', 'WhatsApp'],
    outcome: 'Less no-show risk and faster scheduling with centralized patient management.',
  },
  {
    id: 'mvp-4',
    title: 'Stripe-Like Checkout Flow',
    summary:
      'A conversion-focused flow with clear steps, validation, and performance-first UI patterns.',
    tags: ['Conversion', 'React', 'UI'],
    outcome: 'Reduced friction and improved lead capture quality.',
  },
  {
    id: 'mvp-5',
    title: 'Admin Console',
    summary:
      'A clean admin interface with safe defaults and an extensible foundation for new features.',
    tags: ['Admin', 'SaaS', 'Quality'],
    outcome: 'Faster releases with fewer regressions.',
  },
  {
    id: 'mvp-6',
    title: '4-Week Sprint Delivery',
    summary:
      'A sprint-built product slice with clear weekly milestones and a crisp handoff package.',
    tags: ['Sprint', 'Delivery', 'Roadmap'],
    outcome: 'Shipped a usable v1 with a prioritized backlog.',
  },
]
