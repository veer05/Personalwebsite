import { useId, useState, type KeyboardEvent } from 'react'
import { pillars, type PillarId } from '../data/portfolio'

export function FocusShowcase() {
  const [active, setActive] = useState<PillarId>('agents')
  const tablistId = useId()
  const current = pillars.find((pillar) => pillar.id === active) ?? pillars[0]

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = pillars.findIndex((pillar) => pillar.id === active)
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      const next = pillars[(index + 1) % pillars.length]
      setActive(next.id)
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = pillars[(index - 1 + pillars.length) % pillars.length]
      setActive(next.id)
    }
  }

  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="relative mx-auto max-w-6xl px-5 py-20 md:px-8"
    >
      <p className="section-kicker">02 — Practice</p>
      <h2 id="focus-heading" className="display mt-3 text-4xl md:text-5xl">
        Focus
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft">
        Three pillars from the last three years. The diagrams below are
        conceptual — a way to inspect how I think about the work — and they do
        not describe internal systems.
      </p>

      <div
        role="tablist"
        aria-label="AI engineering focus"
        id={tablistId}
        className="mt-10 flex flex-wrap gap-2"
        onKeyDown={onKeyDown}
      >
        {pillars.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            role="tab"
            id={`tab-${pillar.id}`}
            aria-selected={active === pillar.id}
            aria-controls={`panel-${pillar.id}`}
            tabIndex={active === pillar.id ? 0 : -1}
            className="token px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em]"
            onClick={() => setActive(pillar.id)}
          >
            {pillar.title}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        className="mt-8 grid gap-8 border border-rule bg-[rgba(255,252,246,0.72)] p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8"
      >
        <div>
          <p className="section-kicker">{current.kicker}</p>
          <h3 className="display mt-2 text-3xl">{current.title}</h3>
          <p className="mt-4 text-base leading-7 text-ink-soft">{current.summary}</p>
          <ul className="mt-6 space-y-3 text-sm leading-6 text-ink">
            {current.notes.map((note) => (
              <li key={note} className="border-l border-accent pl-4">
                {note}
              </li>
            ))}
          </ul>
        </div>
        <ol className="grid content-start gap-3">
          {current.nodes.map((node, index) => (
            <li key={node.id} className="arch-node flex items-center gap-4 px-4 py-3">
              <span className="font-mono text-xs text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="display text-xl">{node.label}</span>
              {index < current.nodes.length - 1 ? (
                <span className="ml-auto font-mono text-xs text-ink-soft">↓</span>
              ) : (
                <span className="ml-auto font-mono text-xs text-accent">loop</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
