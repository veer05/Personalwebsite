import { education } from '../data/portfolio'

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-6"
    >
      <h2 id="education-heading" className="display text-3xl md:text-4xl">
        Education
      </h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {education.map((item) => (
          <li key={item.school} className="studio-card p-5">
            <p className="font-mono text-xs text-ink-soft">{item.years}</p>
            <h3 className="mt-2 text-xl font-semibold">{item.school}</h3>
            <p className="mt-2 text-ink-soft">{item.credential}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
