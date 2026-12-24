import { describe, expect, it } from 'vitest'
import {
  caseStudies,
  education,
  experience,
  interests,
  pillars,
  profile,
} from './portfolio'

const PLACEHOLDER_LEAK = /placeholder|todo|tbd|lorem|coming soon|xxx|fixme/i

describe('portfolio data integrity', () => {
  it('exposes only the verified identity facts', () => {
    expect(profile.name).toBe('Veeresh Mahashetti')
    expect(profile.location).toBe('San Jose / San Francisco Bay Area')
    expect(profile.positioning).toBe('Staff-level AI & Software Engineer')
    expect(profile.focusYears).toBe(3)
    expect(profile.focusAreas).toEqual([
      'AI agents',
      'classification',
      'simulation',
    ])
  })

  it('uses the verified public profile URLs', () => {
    expect(profile.links.linkedin).toBe('https://www.linkedin.com/in/veeresh-m')
    expect(profile.links.github).toBe('https://github.com/veer05')
  })

  it('lists the verified experience in reverse chronological order', () => {
    expect(experience).toEqual([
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
    ])
  })

  it('lists the verified education history', () => {
    expect(education).toEqual([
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
    ])
  })

  it('keeps experience, education, and links free of placeholder copy', () => {
    const verifiedBlob = JSON.stringify({ profile, experience, education })
    expect(verifiedBlob).not.toMatch(PLACEHOLDER_LEAK)
  })

  it('defines the three verified personal interests', () => {
    expect(interests.map((interest) => interest.id)).toEqual([
      'traveling',
      'coding',
      'investing',
    ])
    expect(interests.map((interest) => interest.label)).toEqual([
      'Traveling',
      'Coding',
      'Investing',
    ])
  })

  it('keeps public copy free of poetic filler', () => {
    const publicCopy = JSON.stringify({ profile, interests, pillars })
    expect(publicCopy).not.toMatch(
      /working notebook|keep the work human|new cities reset|taste\.|folio 01|currently inspecting/i,
    )
  })

  it('derives the current Tesla role badge from verified experience', () => {
    expect(profile.currentRole).toBe('Staff Software Developer @ Tesla')
    expect(profile.teslaTenureLabel).toMatch(/^\d\+ yrs at Tesla$/)
  })

  it('defines the three AI engineering pillars without invented project claims', () => {
    expect(pillars.map((pillar) => pillar.id)).toEqual([
      'agents',
      'classification',
      'simulation',
    ])
    const pillarBlob = JSON.stringify(pillars)
    expect(pillarBlob).not.toMatch(/tesla autopilot|optimus|dojo|fsd|revenue|accuracy of \d/i)
  })

  it('exposes three clearly labeled draft case-study slots', () => {
    expect(caseStudies).toHaveLength(3)
    expect(caseStudies.map((study) => study.title)).toEqual([
      'AI Agents',
      'Classification Systems',
      'Simulation Apps',
    ])
    for (const study of caseStudies) {
      expect(study.status).toBe('draft-placeholder')
      expect(study.placeholderLabel).toMatch(/draft placeholder/i)
      expect(study.highlights).toEqual([])
    }
  })
})
