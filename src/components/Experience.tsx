import { experience } from '../data/portfolio'

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative mx-auto max-w-6xl px-5 py-20 md:px-8"
    >
      <p className="section-kicker">03 — Record</p>
      <h2 id="experience-heading" className="display mt-3 text-4xl md:text-5xl">
        Experience
      </h2>
      <ol className="mt-10 divide-y divide-rule border-y border-rule">
        {experience.map((role) => (
          <li
            key={`${role.company}-${role.title}-${role.start}`}
            className="grid gap-2 py-6 md:grid-cols-[220px_1fr_auto] md:items-baseline"
          >
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
              {role.start} – {role.end}
            </p>
            <div>
              <h3 className="display text-2xl">{role.title}</h3>
              <p className="mt-1 text-ink-soft">{role.company}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
