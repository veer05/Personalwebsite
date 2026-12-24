import { navItems, profile } from '../data/portfolio'

type HeaderProps = {
  motionEnabled: boolean
  onToggleMotion: () => void
}

export function Header({ motionEnabled, onToggleMotion }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#top" className="display text-base tracking-tight md:text-lg">
          Veeresh Mahashetti
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-ink-soft hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={profile.links.linkedin}
            className="hidden text-sm text-ink-soft hover:text-ink sm:inline"
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            className="hidden text-sm text-ink-soft hover:text-ink sm:inline"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <button
            type="button"
            className="token px-2.5 py-1 text-xs"
            aria-pressed={motionEnabled}
            onClick={onToggleMotion}
          >
            Motion {motionEnabled ? 'on' : 'off'}
          </button>
        </div>
      </div>
    </header>
  )
}
