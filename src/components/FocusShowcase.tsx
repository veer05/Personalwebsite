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
      setActive(pillars[(index + 1) % pillars.length].id)
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      setActive(pillars[(index - 1 + pillars.length) % pillars.length].id)
    }
  }

  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-6"
    >
      <h2 id="focus-heading" className="display text-3xl md:text-4xl">
        Focus
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-7 text-ink-soft">
        Three areas from the last 3 years. The flows below are conceptual and do
        not describe internal systems.
      </p>

      <div
        role="tablist"
        aria-label="Focus pillars"
        id={tablistId}
        className="mt-8 flex flex-wrap gap-2"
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
            className="token px-4 py-2 text-sm"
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
        className="studio-card mt-6 grid gap-8 p-6 md:grid-cols-[1.1fr_0.9fr]"
      >
        <div>
          <p className="font-mono text-xs text-accent">{current.kicker}</p>
          <h3 className="display mt-2 text-2xl">{current.title}</h3>
          <p className="mt-3 text-base leading-7 text-ink-soft">{current.summary}</p>
          <ul className="mt-5 space-y-3 text-sm leading-6">
            {current.notes.map((note) => (
              <li key={note} className="border-l-2 border-accent pl-3">
                {note}
              </li>
            ))}
          </ul>
        </div>
        <ol className="grid content-start gap-2">
          {current.nodes.map((node, index) => (
            <li key={node.id} className="arch-node flex items-center gap-3 px-4 py-3">
              <span className="font-mono text-xs text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-medium">{node.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
