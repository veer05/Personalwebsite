import { caseStudies } from '../data/portfolio'

export function CaseStudies() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative mx-auto max-w-6xl px-5 py-20 md:px-8"
    >
      <p className="section-kicker">04 — Work</p>
      <h2 id="work-heading" className="display mt-3 text-4xl md:text-5xl">
        Selected work
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft">
        Three slots, waiting on real project highlights. Nothing here invents
        names, metrics, or internal detail.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {caseStudies.map((study, index) => (
          <article key={study.id} className="border border-rule bg-[rgba(255,252,246,0.7)] p-5">
            <p className="font-mono text-xs text-accent">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="display mt-3 text-2xl">{study.title}</h3>
            <p className="mt-4 inline-block border border-accent/40 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent-deep">
              {study.placeholderLabel}
            </p>
            <p className="mt-4 text-sm leading-6 text-ink-soft">{study.summary}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
