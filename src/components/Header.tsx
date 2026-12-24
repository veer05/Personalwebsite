import { navItems, profile } from '../data/portfolio'

type HeaderProps = {
  motionEnabled: boolean
  onToggleMotion: () => void
}

export function Header({ motionEnabled, onToggleMotion }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-rule/80 bg-paper/95">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-3 md:px-8">
        <a href="#top" className="display text-lg tracking-tight text-ink">
          VM
        </a>
        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center gap-4 overflow-x-auto md:order-none md:w-auto md:gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rule-link whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-soft md:text-[0.72rem] md:tracking-[0.16em]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="token whitespace-nowrap px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em]"
            aria-pressed={motionEnabled}
            onClick={onToggleMotion}
          >
            Motion {motionEnabled ? 'on' : 'off'}
          </button>
          <a
            href={profile.links.linkedin}
            className="rule-link hidden font-mono text-[0.68rem] uppercase tracking-[0.14em] sm:inline"
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            className="rule-link hidden font-mono text-[0.68rem] uppercase tracking-[0.14em] sm:inline"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}
