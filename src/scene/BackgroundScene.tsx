import { Canvas } from '@react-three/fiber'
import type { InterestId } from '../data/portfolio'
import { usePointerAndScroll } from '../hooks/usePointerAndScroll'
import { useWebGLSupport } from '../hooks/useWebGLSupport'
import { InterestSculpture } from './objects'
import { SceneFallback } from './SceneFallback'

type BackgroundSceneProps = {
  interest: InterestId
  motionEnabled: boolean
}

export function BackgroundScene({ interest, motionEnabled }: BackgroundSceneProps) {
  const webgl = useWebGLSupport()
  const { pointer, scroll } = usePointerAndScroll(motionEnabled)

  if (!webgl) {
    return <SceneFallback interest={interest} />
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" data-testid="webgl-scene">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 8.4], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={motionEnabled ? 'always' : 'demand'}
      >
        <ambientLight intensity={0.9} />
        <InterestSculpture
          interest={interest}
          motionEnabled={motionEnabled}
          pointer={motionEnabled ? pointer : { x: 0, y: 0 }}
          scroll={motionEnabled ? scroll : 0}
        />
      </Canvas>
      <div className="scene-scrim" />
    </div>
  )
}
