import { profile, type InterestId } from '../data/portfolio'
import { InterestControls } from './InterestControls'

type HeroProps = {
  interest: InterestId
  onInterestChange: (id: InterestId) => void
}

export function Hero({ interest, onInterestChange }: HeroProps) {
  return (
    <section id="top" className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-16 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:pt-24">
      <div>
        <p className="section-kicker">Folio 01 — Bay Area</p>
        <h1
          aria-label="Veeresh Mahashetti"
          className="display mt-5 text-[clamp(2.7rem,8vw,6.4rem)] leading-[0.9] text-ink"
        >
          <span className="block">Veeresh</span>
          <span className="block">Mahashetti</span>
        </h1>
        <p className="mt-6 text-lg text-ink md:text-xl">{profile.positioning}</p>
        <p className="mt-2 font-mono text-sm tracking-wide text-ink-soft">{profile.location}</p>
        <p className="mt-8 max-w-xl text-base leading-7 text-ink-soft md:text-lg">
          I have spent the last 3 years designing extensive applications for AI
          agents, classification, and simulation. The rest of the page is a
          working notebook: verified history, three engineering pillars, and
          the interests that keep the work human — traveling, coding, and
          investing.
        </p>
        <div className="mt-8 flex flex-wrap gap-5">
          <a
            href={profile.links.linkedin}
            className="rule-link font-mono text-xs uppercase tracking-[0.16em]"
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            className="rule-link font-mono text-xs uppercase tracking-[0.16em]"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </div>
        <InterestControls value={interest} onChange={onInterestChange} />
      </div>
      <aside className="relative hidden min-h-[280px] md:block" aria-hidden="true">
        <div className="absolute right-0 bottom-2 w-56 border border-rule bg-paper p-4">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">
            Currently inspecting
          </p>
          <p className="display mt-2 text-3xl capitalize">{interest}</p>
          <p className="mt-3 text-sm leading-6 text-ink-soft">
            The background sculptures follow the pointer and the page. Choose an
            interest to bring its object forward.
          </p>
        </div>
      </aside>
    </section>
  )
}
