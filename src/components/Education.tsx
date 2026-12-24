import { education } from '../data/portfolio'

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative mx-auto max-w-6xl px-5 py-20 md:px-8"
    >
      <p className="section-kicker">05 — Study</p>
      <h2 id="education-heading" className="display mt-3 text-4xl md:text-5xl">
        Education
      </h2>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {education.map((item) => (
          <li key={item.school} className="border-t border-rule pt-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
              {item.years}
            </p>
            <h3 className="display mt-2 text-2xl">{item.school}</h3>
            <p className="mt-2 text-ink-soft">{item.credential}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
