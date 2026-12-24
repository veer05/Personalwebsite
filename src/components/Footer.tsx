import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="relative border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="display text-2xl">{profile.name}</p>
          <p className="mt-1 text-sm text-ink-soft">{profile.location}</p>
        </div>
        <div className="flex gap-5">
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
      </div>
    </footer>
  )
}
