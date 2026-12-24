import type { InterestId } from '../data/portfolio'

const drawings: Record<InterestId, string> = {
  traveling: 'Wireframe globe and orbital path',
  coding: 'Geometric node graph',
  investing: 'Stepped market prism',
}

export function SceneFallback({ interest }: { interest: InterestId }) {
  return (
    <div
      className="scene-fallback pointer-events-none fixed inset-0 z-0 flex items-center justify-end pr-[6vw] opacity-40"
      aria-hidden="true"
      data-testid="scene-fallback"
    >
      <svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
        <title>{drawings[interest]}</title>
        {interest === 'traveling' && (
          <>
            <circle cx="120" cy="120" r="62" fill="none" stroke="#1c1915" strokeWidth="1.4" />
            <ellipse cx="120" cy="120" rx="62" ry="24" fill="none" stroke="#1c1915" strokeWidth="1" />
            <ellipse cx="120" cy="120" rx="28" ry="62" fill="none" stroke="#1c1915" strokeWidth="1" />
            <ellipse
              cx="120"
              cy="120"
              rx="86"
              ry="34"
              fill="none"
              stroke="#b4532a"
              strokeWidth="1.4"
              transform="rotate(-18 120 120)"
            />
          </>
        )}
        {interest === 'coding' && (
          <>
            <polygon
              points="120,38 188,78 188,158 120,198 52,158 52,78"
              fill="none"
              stroke="#1c1915"
              strokeWidth="1.4"
            />
            <circle cx="120" cy="78" r="5" fill="#b4532a" />
            <circle cx="168" cy="118" r="5" fill="#1c1915" />
            <circle cx="92" cy="142" r="5" fill="#1c1915" />
            <circle cx="138" cy="158" r="5" fill="#b4532a" />
            <path d="M120 78 L168 118 L138 158 L92 142 Z" fill="none" stroke="#b4532a" />
          </>
        )}
        {interest === 'investing' && (
          <>
            <rect x="48" y="168" width="144" height="4" fill="#1c1915" />
            <rect x="58" y="118" width="16" height="50" fill="#1c1915" />
            <rect x="84" y="92" width="16" height="76" fill="#1c1915" />
            <rect x="110" y="108" width="16" height="60" fill="#1c1915" />
            <rect x="136" y="70" width="16" height="98" fill="#b4532a" />
            <rect x="162" y="98" width="16" height="70" fill="#1c1915" />
            <path
              d="M66 112 C 92 86, 118 124, 144 74 S 176 96, 178 90"
              fill="none"
              stroke="#b4532a"
              strokeWidth="1.6"
            />
          </>
        )}
      </svg>
    </div>
  )
}
