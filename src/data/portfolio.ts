export type ExperienceRole = {
  company: string
  title: string
  start: string
  end: string
}

export type EducationItem = {
  school: string
  credential: string
  years: string
}

export type InterestId = 'traveling' | 'coding' | 'investing'

export type Interest = {
  id: InterestId
  label: string
  object: string
  caption: string
}

export type PillarId = 'agents' | 'classification' | 'simulation'

export type PillarNode = {
  id: string
  label: string
}

export type Pillar = {
  id: PillarId
  title: string
  kicker: string
  summary: string
  notes: string[]
  nodes: PillarNode[]
}

export type CaseStudy = {
  id: string
  title: string
  status: 'draft-placeholder'
  placeholderLabel: string
  summary: string
  highlights: string[]
}

export const profile = {
  name: 'Veeresh Mahashetti',
  location: 'San Jose / San Francisco Bay Area',
  positioning: 'Staff-level AI & Software Engineer',
  focusYears: 3,
  focusAreas: ['AI agents', 'classification', 'simulation'] as const,
  summary:
    'Spent the last 3 years designing extensive applications for AI agents, classification, and simulation.',
  links: {
    linkedin: 'https://www.linkedin.com/in/veeresh-m',
    github: 'https://github.com/veer05',
  },
}

export const experience: ExperienceRole[] = [
  {
    company: 'Tesla',
    title: 'Staff Software Developer',
    start: 'Aug 2024',
    end: 'Present',
  },
  {
    company: 'Tesla',
    title: 'Senior Software Engineer',
    start: 'Sep 2021',
    end: 'Aug 2024',
  },
  {
    company: 'Tesla',
    title: 'Software Engineer',
    start: 'Jan 2020',
    end: 'Sep 2021',
  },
  {
    company: 'Tesla',
    title: 'Full-stack Developer Co-Op / Intern',
    start: 'Jan 2019',
    end: 'Aug 2019',
  },
  {
    company: 'Accenture, India',
    title: 'Application Development Analyst',
    start: 'Sep 2014',
    end: 'Jul 2017',
  },
]

export const education: EducationItem[] = [
  {
    school: 'Northeastern University',
    credential: 'M.S. in Computer Science',
    years: '2017 – 2019',
  },
  {
    school: 'JSS Academy of Technical Education, Bangalore',
    credential: 'B.E. in Information Science Engineering',
    years: '2010 – 2014',
  },
]

export const interests: Interest[] = [
  {
    id: 'traveling',
    label: 'Traveling',
    object: 'Compass globe',
    caption:
      'Traveling — a wireframe globe and orbital path. New cities reset how I notice systems, constraints, and taste.',
  },
  {
    id: 'coding',
    label: 'Coding',
    object: 'Node polyhedron',
    caption:
      'Coding — a geometric node graph. The same instinct that ships production software: structure first, ornament later.',
  },
  {
    id: 'investing',
    label: 'Investing',
    object: 'Market prism',
    caption:
      'Investing — stepped candlestick geometry. I read markets the way I read systems: trend, noise, and the cost of being wrong.',
  },
]

export const pillars: Pillar[] = [
  {
    id: 'agents',
    title: 'AI Agents',
    kicker: 'Pillar 01',
    summary:
      'Agent applications that plan, call tools, keep state, and stay reviewable. The work is designing the loop — not decorating a chat box.',
    notes: [
      'Separate intent, planning, tool use, and memory so each step can be inspected.',
      'Treat evaluation as part of the product: the agent should fail in ways a human can see.',
      'Keep the human in the path wherever the cost of a wrong action is high.',
    ],
    nodes: [
      { id: 'intent', label: 'Intent' },
      { id: 'planner', label: 'Planner' },
      { id: 'tools', label: 'Tools' },
      { id: 'memory', label: 'Memory' },
      { id: 'review', label: 'Review' },
    ],
  },
  {
    id: 'classification',
    title: 'Classification',
    kicker: 'Pillar 02',
    summary:
      'Classification systems that turn noisy signals into decisions. The craft is the boundary: features, thresholds, and what happens when the model is unsure.',
    notes: [
      'Start from the decision the system must make, then work backward to features.',
      'Make uncertainty visible. A silent wrong label is worse than an explicit abstain.',
      'Design the review path for the cases the model should not own alone.',
    ],
    nodes: [
      { id: 'signal', label: 'Signal' },
      { id: 'features', label: 'Features' },
      { id: 'model', label: 'Model' },
      { id: 'threshold', label: 'Threshold' },
      { id: 'decision', label: 'Decision' },
    ],
  },
  {
    id: 'simulation',
    title: 'Simulation',
    kicker: 'Pillar 03',
    summary:
      'Simulation apps that let a team rehearse a world before it happens. Useful simulations are explicit about scenario, actors, and the metrics that count.',
    notes: [
      'Define the scenario and the world model before adding visual polish.',
      'Give actors clear rules so a run can be replayed and compared.',
      'Close the loop with metrics a human can argue with, not a single vanity score.',
    ],
    nodes: [
      { id: 'scenario', label: 'Scenario' },
      { id: 'world', label: 'World' },
      { id: 'actors', label: 'Actors' },
      { id: 'rollout', label: 'Rollout' },
      { id: 'metrics', label: 'Metrics' },
    ],
  },
]

export const caseStudies: CaseStudy[] = [
  {
    id: 'ai-agents',
    title: 'AI Agents',
    status: 'draft-placeholder',
    placeholderLabel:
      "Draft placeholder — awaiting Veeresh's real project highlights",
    summary:
      'Reserved slot for a verified AI agents case study. Replace this copy in src/data/portfolio.ts with real project highlights.',
    highlights: [],
  },
  {
    id: 'classification-systems',
    title: 'Classification Systems',
    status: 'draft-placeholder',
    placeholderLabel:
      "Draft placeholder — awaiting Veeresh's real project highlights",
    summary:
      'Reserved slot for a verified classification case study. Replace this copy in src/data/portfolio.ts with real project highlights.',
    highlights: [],
  },
  {
    id: 'simulation-apps',
    title: 'Simulation Apps',
    status: 'draft-placeholder',
    placeholderLabel:
      "Draft placeholder — awaiting Veeresh's real project highlights",
    summary:
      'Reserved slot for a verified simulation case study. Replace this copy in src/data/portfolio.ts with real project highlights.',
    highlights: [],
  },
]

export const navItems = [
  { href: '#focus', label: 'Focus' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#education', label: 'Education' },
] as const
