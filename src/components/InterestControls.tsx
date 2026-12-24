import { interests, type InterestId } from '../data/portfolio'

type InterestControlsProps = {
  value: InterestId
  onChange: (id: InterestId) => void
}

export function InterestControls({ value, onChange }: InterestControlsProps) {
  const active = interests.find((interest) => interest.id === value) ?? interests[0]

  return (
    <div className="mt-10 max-w-xl">
      <p className="section-kicker mb-3">Personal interests</p>
      <div
        role="group"
        aria-label="Personal interests"
        className="flex flex-wrap gap-2"
      >
        {interests.map((interest) => (
          <button
            key={interest.id}
            type="button"
            className="token px-3 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em]"
            aria-pressed={value === interest.id}
            onClick={() => onChange(interest.id)}
          >
            {interest.label}
          </button>
        ))}
      </div>
      <p data-testid="interest-caption" className="mt-4 max-w-lg text-sm leading-6 text-ink-soft">
        {active.caption}
      </p>
    </div>
  )
}
