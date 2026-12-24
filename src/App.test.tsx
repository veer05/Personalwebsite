import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'
import { caseStudies, education, experience, profile } from './data/portfolio'

describe('portfolio page', () => {
  it('renders the verified hero identity and public links', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /veeresh mahashetti/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(profile.positioning)).toBeInTheDocument()
    expect(screen.getAllByText(profile.location).length).toBeGreaterThan(0)
    expect(
      screen.getByText(/last 3 years designing extensive applications/i),
    ).toBeInTheDocument()

    const linkedin = screen.getAllByRole('link', { name: /linkedin/i })
    const github = screen.getAllByRole('link', { name: /github/i })
    expect(linkedin[0]).toHaveAttribute('href', profile.links.linkedin)
    expect(github[0]).toHaveAttribute('href', profile.links.github)
  })

  it('renders core landmark sections', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument()

    expect(screen.getByRole('heading', { level: 2, name: 'Focus' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Selected work' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Education' })).toBeInTheDocument()
  })

  it('renders every verified experience and education entry', () => {
    render(<App />)

    for (const role of experience) {
      expect(screen.getByText(role.title)).toBeInTheDocument()
      expect(screen.getAllByText(role.company).length).toBeGreaterThan(0)
      expect(screen.getByText(`${role.start} – ${role.end}`)).toBeInTheDocument()
    }

    for (const item of education) {
      expect(screen.getByText(item.school)).toBeInTheDocument()
      expect(screen.getByText(item.credential)).toBeInTheDocument()
      expect(screen.getByText(item.years)).toBeInTheDocument()
    }
  })

  it('does not leak placeholder copy into experience or contact links', () => {
    render(<App />)

    const experienceSection = screen.getByRole('region', { name: /experience/i })
    expect(experienceSection.textContent).not.toMatch(
      /placeholder|todo|tbd|lorem ipsum/i,
    )

    for (const link of screen.getAllByRole('link')) {
      const href = link.getAttribute('href') ?? ''
      if (/linkedin|github/i.test(link.textContent ?? '') || /linkedin|github/i.test(href)) {
        expect(href).toMatch(/^https:\/\/(www\.)?(linkedin\.com\/in\/veeresh-m|github\.com\/veer05)$/)
      }
    }
  })

  it('lets visitors switch AI engineering pillars', async () => {
    const user = userEvent.setup()
    render(<App />)

    const tablist = screen.getByRole('tablist', { name: /ai engineering focus/i })
    const agents = within(tablist).getByRole('tab', { name: /ai agents/i })
    const classification = within(tablist).getByRole('tab', { name: /classification/i })
    const simulation = within(tablist).getByRole('tab', { name: /simulation/i })

    expect(agents).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent(/agents/i)

    await user.click(classification)
    expect(classification).toHaveAttribute('aria-selected', 'true')
    expect(agents).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByRole('tabpanel')).toHaveTextContent(/classification/i)

    await user.click(simulation)
    expect(simulation).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent(/simulation/i)
  })

  it('lets visitors highlight a personal interest', async () => {
    const user = userEvent.setup()
    render(<App />)

    const group = screen.getByRole('group', { name: /personal interests/i })
    const traveling = within(group).getByRole('button', { name: /traveling/i })
    const coding = within(group).getByRole('button', { name: /coding/i })
    const investing = within(group).getByRole('button', { name: /investing/i })

    expect(traveling).toHaveAttribute('aria-pressed', 'true')

    await user.click(coding)
    expect(coding).toHaveAttribute('aria-pressed', 'true')
    expect(traveling).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByTestId('interest-caption')).toHaveTextContent(/coding/i)

    await user.click(investing)
    expect(investing).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('interest-caption')).toHaveTextContent(/investing/i)
  })

  it('exposes a motion toggle that can disable animation', async () => {
    const user = userEvent.setup()
    render(<App />)

    const toggle = screen.getByRole('button', { name: /motion/i })
    expect(toggle).toHaveAttribute('aria-pressed')

    const initial = toggle.getAttribute('aria-pressed')
    await user.click(toggle)
    expect(toggle.getAttribute('aria-pressed')).not.toBe(initial)
  })

  it('labels case studies as draft placeholders awaiting real highlights', () => {
    render(<App />)

    const work = screen.getByRole('region', { name: /selected work/i })
    for (const study of caseStudies) {
      expect(within(work).getByRole('heading', { name: study.title })).toBeInTheDocument()
      expect(within(work).getAllByText(study.placeholderLabel).length).toBeGreaterThan(0)
    }
  })

  it('provides a skip link and named interactive controls', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute(
      'href',
      '#content',
    )
    expect(screen.getByRole('button', { name: /motion/i })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /personal interests/i })).toBeInTheDocument()
    expect(screen.getByRole('tablist', { name: /ai engineering focus/i })).toBeInTheDocument()
  })
})
