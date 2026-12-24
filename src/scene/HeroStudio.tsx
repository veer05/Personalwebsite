import { Canvas } from '@react-three/fiber'
import { interests, type InterestId } from '../data/portfolio'
import { useWebGLSupport } from '../hooks/useWebGLSupport'
import { InterestSculpture, useSpinState } from './objects'
import { SceneFallback } from './SceneFallback'
import { useState } from 'react'

type HeroStudioProps = {
  interest: InterestId
  motionEnabled: boolean
  onInterestChange: (id: InterestId) => void
}

export function HeroStudio({
  interest,
  motionEnabled,
  onInterestChange,
}: HeroStudioProps) {
  const webgl = useWebGLSupport()
  const [hovered, setHovered] = useState<InterestId | null>(null)
  const [spins, setSpins] = useSpinState()
  const active = interests.find((item) => item.id === (hovered ?? interest)) ?? interests[0]

  const select = (id: InterestId) => {
    onInterestChange(id)
    setHovered(id)
  }

  return (
    <div className="hero-studio studio-card relative flex h-full min-h-[240px] flex-col overflow-hidden md:min-h-[420px]">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2">
        <p className="text-sm font-medium">Studio objects</p>
        <p className="font-mono text-xs text-ink-soft">hover · click · drag</p>
      </div>
      <div className="relative min-h-[220px] flex-1">
        {webgl ? (
          <>
            <div className="absolute inset-0" data-testid="webgl-scene">
              <Canvas
                dpr={[1, 1.6]}
                camera={{ position: [0, 0.05, 7.4], fov: 36 }}
                gl={{ antialias: true, alpha: true }}
                frameloop={motionEnabled ? 'always' : 'demand'}
              >
                <color attach="background" args={['#f8fafc']} />
                <ambientLight intensity={0.85} />
                <directionalLight position={[4, 6, 5]} intensity={1.35} />
                <directionalLight position={[-3, 2, -2]} intensity={0.35} />
                <InterestSculpture
                  interest={interest}
                  hovered={hovered}
                  motionEnabled={motionEnabled}
                  spins={spins}
                  onHover={setHovered}
                  onSelect={select}
                  onDrag={(id, delta) =>
                    setSpins((current) => ({ ...current, [id]: current[id] + delta }))
                  }
                />
              </Canvas>
            </div>
            <div className="sr-only" role="group" aria-label="Interest objects">
              {interests.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${item.label} object`}
                  onClick={() => select(item.id)}
                >
                  {item.label} object
                </button>
              ))}
            </div>
          </>
        ) : (
          <SceneFallback interest={interest} onSelect={select} />
        )}
        <div
          data-testid="object-tooltip"
          className="pointer-events-none absolute bottom-3 left-3 right-3 studio-card px-3 py-2 text-sm"
        >
          <span className="font-medium">{active.label}</span>
          <span className="text-ink-soft"> — {active.object}</span>
        </div>
      </div>
    </div>
  )
}
