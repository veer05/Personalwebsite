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

function teslaTenureLabel(now = new Date()): string {
  const elapsedYears = now.getUTCFullYear() - 2020
  return `${elapsedYears}+ yrs at Tesla`
}

export const profile = {
  name: 'Veeresh Mahashetti',
  location: 'San Jose / San Francisco Bay Area',
  positioning: 'Staff-level AI & Software Engineer',
  currentRole: 'Staff Software Developer @ Tesla',
  teslaTenureLabel: teslaTenureLabel(),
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
    object: 'Desk globe',
    caption: 'Traveling. Drag the globe to spin it, or click it to bring it forward.',
  },
  {
    id: 'coding',
    label: 'Coding',
    object: 'Keycap cluster',
    caption: 'Coding. Click the keycap to focus it. Hover to see the node cluster.',
  },
  {
    id: 'investing',
    label: 'Investing',
    object: 'Market bars',
    caption: 'Investing. Hover the bars to inspect the stack, then click to pin it.',
  },
]

export const pillars: Pillar[] = [
  {
    id: 'agents',
    title: 'AI Agents',
    kicker: '01',
    summary:
      'Agent apps that plan, call tools, keep state, and stay reviewable.',
    notes: [
      'Keep intent, planning, tools, and memory separate so each step can be inspected.',
      'Make failures visible. An agent that fails quietly is hard to trust.',
      'Keep a person in the path when a wrong action is expensive.',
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
    kicker: '02',
    summary:
      'Classification systems that turn noisy signals into decisions, including when the model should abstain.',
    notes: [
      'Start from the decision, then work backward to features.',
      'Show uncertainty. A silent wrong label is worse than an explicit abstain.',
      'Route the hard cases to a review path.',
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
    kicker: '03',
    summary:
      'Simulation apps that let a team rehearse a scenario before it happens.',
    notes: [
      'Define the scenario and world model before adding polish.',
      'Give actors clear rules so a run can be replayed.',
      'Close with metrics a person can argue with.',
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
