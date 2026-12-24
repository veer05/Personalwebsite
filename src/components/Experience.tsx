import { experience } from '../data/portfolio'

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-6"
    >
      <h2 id="experience-heading" className="display text-3xl md:text-4xl">
        Experience
      </h2>
      <ol className="mt-8 divide-y divide-rule border-y border-rule bg-white/80">
        {experience.map((role) => (
          <li
            key={`${role.company}-${role.title}-${role.start}`}
            className="grid gap-2 px-4 py-5 md:grid-cols-[220px_1fr] md:items-baseline"
          >
            <p className="font-mono text-xs text-ink-soft">
              {role.start} – {role.end}
            </p>
            <div>
              <h3 className="text-xl font-semibold">{role.title}</h3>
              <p className="mt-1 text-ink-soft">{role.company}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
