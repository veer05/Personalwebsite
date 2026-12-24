import { lazy, Suspense, useState, type KeyboardEvent } from 'react'
import { pillars, profile, type InterestId, type PillarId } from '../data/portfolio'
import { useBayAreaClock } from '../hooks/useBayAreaClock'
import { SceneFallback } from '../scene/SceneFallback'
import { InterestControls } from './InterestControls'

const HeroStudio = lazy(() =>
  import('../scene/HeroStudio').then((module) => ({ default: module.HeroStudio })),
)

type HeroProps = {
  interest: InterestId
  motionEnabled: boolean
  onInterestChange: (id: InterestId) => void
}

export function Hero({ interest, motionEnabled, onInterestChange }: HeroProps) {
  const clock = useBayAreaClock()
  const [pillarId, setPillarId] = useState<PillarId>('agents')
  const pillar = pillars.find((item) => item.id === pillarId) ?? pillars[0]

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = pillars.findIndex((item) => item.id === pillarId)
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      setPillarId(pillars[(index + 1) % pillars.length].id)
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      setPillarId(pillars[(index - 1 + pillars.length) % pillars.length].id)
    }
  }

  return (
    <section
      id="top"
      aria-label="Intro"
      className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 md:grid md:min-h-[calc(100vh-4.25rem)] md:grid-cols-[1.05fr_0.95fr] md:px-6 md:py-5"
    >
      <div className="studio-card order-1 p-4 md:order-1 md:col-start-1 md:row-start-1 md:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge">{profile.currentRole}</span>
          <span className="badge">{profile.teslaTenureLabel}</span>
          <span className="badge" data-testid="local-clock">
            San Jose · {clock} PT
          </span>
        </div>
        <h1
          aria-label="Veeresh Mahashetti"
          className="display mt-4 text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.92] md:mt-5"
        >
          Veeresh Mahashetti
        </h1>
        <p className="mt-3 text-lg">{profile.positioning}</p>
        <p className="mt-1 text-sm text-ink-soft">{profile.location}</p>
        <p className="mt-3 max-w-xl text-base leading-7 text-ink-soft md:mt-4">
          Spent the last 3 years designing extensive applications for AI
          agents, classification, and simulation.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 md:mt-5">
          <a
            href={profile.links.linkedin}
            className="token px-3 py-1.5 text-sm"
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            className="token px-3 py-1.5 text-sm"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a href="#work" className="token px-3 py-1.5 text-sm">
            Jump to Work
          </a>
        </div>
      </div>

      <div className="order-2 grid gap-4 md:order-2 md:col-start-2 md:row-span-2 md:row-start-1 md:grid-rows-[1fr_auto]">
        <Suspense
          fallback={<SceneFallback interest={interest} onSelect={onInterestChange} />}
        >
          <HeroStudio
            interest={interest}
            motionEnabled={motionEnabled}
            onInterestChange={onInterestChange}
          />
        </Suspense>
        <div className="studio-card p-4">
          <InterestControls value={interest} onChange={onInterestChange} />
        </div>
      </div>

      <div className="studio-card order-3 p-4 md:order-3 md:col-start-1 md:row-start-2 md:p-6">
        <div
          role="tablist"
          aria-label="AI engineering focus"
          className="flex flex-wrap gap-2"
          onKeyDown={onKeyDown}
        >
          {pillars.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`hero-tab-${item.id}`}
              aria-selected={pillarId === item.id}
              aria-controls="hero-pillar-panel"
              tabIndex={pillarId === item.id ? 0 : -1}
              className="token px-3 py-1.5 text-sm"
              onClick={() => setPillarId(item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="hero-pillar-panel"
          aria-labelledby={`hero-tab-${pillar.id}`}
          className="mt-3 border border-rule bg-paper px-4 py-3"
        >
          <p className="font-medium">{pillar.title}</p>
          <p className="mt-1 text-sm leading-6 text-ink-soft">{pillar.summary}</p>
          <ol className="mt-3 flex flex-wrap gap-2">
            {pillar.nodes.map((node) => (
              <li key={node.id} className="badge">
                {node.label}
              </li>
            ))}
          </ol>
        </div>
      </div>

    </section>
  )
}
