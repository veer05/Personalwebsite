import { useEffect, useState } from 'react'
import { CaseStudies } from './components/CaseStudies'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { FocusShowcase } from './components/FocusShowcase'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import type { InterestId } from './data/portfolio'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [motionEnabled, setMotionEnabled] = useState(!prefersReducedMotion)
  const [interest, setInterest] = useState<InterestId>('traveling')

  useEffect(() => {
    setMotionEnabled(!prefersReducedMotion)
  }, [prefersReducedMotion])

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off'
  }, [motionEnabled])

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="relative z-10">
        <Header
          motionEnabled={motionEnabled}
          onToggleMotion={() => setMotionEnabled((value) => !value)}
        />
        <main id="content">
          <Hero
            interest={interest}
            motionEnabled={motionEnabled}
            onInterestChange={setInterest}
          />
          <FocusShowcase />
          <Experience />
          <CaseStudies />
          <Education />
        </main>
        <Footer />
      </div>
    </>
  )
}
