import { interests, type InterestId } from '../data/portfolio'

export function SceneFallback({
  interest,
  onSelect,
}: {
  interest: InterestId
  onSelect: (id: InterestId) => void
}) {
  return (
    <div
      className="grid h-full grid-cols-3 items-end gap-3 p-4"
      role="group"
      aria-label="Interest objects"
      data-testid="scene-fallback"
    >
      {interests.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`studio-card flex min-h-28 flex-col items-center justify-end gap-2 p-3 text-sm ${
            interest === item.id ? 'border-ink' : ''
          }`}
          aria-pressed={interest === item.id}
          aria-label={`${item.label} object`}
          onClick={() => onSelect(item.id)}
        >
          <span
            className="block h-16 w-16 rounded-full"
            style={{
              background:
                item.id === 'traveling'
                  ? '#0f8a7a'
                  : item.id === 'coding'
                    ? '#1f4fff'
                    : '#d97706',
            }}
          />
          {item.label}
        </button>
      ))}
    </div>
  )
}
