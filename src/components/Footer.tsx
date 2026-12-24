import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-rule bg-white/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-ink-soft">{profile.location}</p>
        </div>
        <div className="flex gap-4 text-sm">
          <a href={profile.links.linkedin} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href={profile.links.github} rel="noreferrer" target="_blank">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
