import { caseStudies } from '../data/portfolio'

export function CaseStudies() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-6"
    >
      <h2 id="work-heading" className="display text-3xl md:text-4xl">
        Selected work
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-7 text-ink-soft">
        Three slots waiting on real project highlights. No invented names,
        metrics, or internal detail.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {caseStudies.map((study, index) => (
          <article key={study.id} className="studio-card p-5">
            <p className="font-mono text-xs text-accent">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-2 text-xl font-semibold">{study.title}</h3>
            <p className="mt-3 inline-block border border-accent/30 bg-paper px-2 py-1 text-xs text-accent-deep">
              {study.placeholderLabel}
            </p>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{study.summary}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
