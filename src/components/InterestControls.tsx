import { interests, type InterestId } from '../data/portfolio'

type InterestControlsProps = {
  value: InterestId
  onChange: (id: InterestId) => void
}

export function InterestControls({ value, onChange }: InterestControlsProps) {
  const active = interests.find((interest) => interest.id === value) ?? interests[0]

  return (
    <div>
      <div
        role="group"
        aria-label="Personal interests"
        className="flex flex-wrap gap-2"
      >
        {interests.map((interest) => (
          <button
            key={interest.id}
            type="button"
            className="token px-3 py-1.5 text-sm"
            aria-pressed={value === interest.id}
            onClick={() => onChange(interest.id)}
          >
            {interest.label}
          </button>
        ))}
      </div>
      <p data-testid="interest-caption" className="mt-3 text-sm leading-6 text-ink-soft">
        {active.caption}
      </p>
    </div>
  )
}
