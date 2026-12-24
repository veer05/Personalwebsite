import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  BufferGeometry,
  CatmullRomCurve3,
  Float32BufferAttribute,
  Group,
  Vector3,
} from 'three'
import type { InterestId } from '../data/portfolio'

const INK = '#1c1915'
const ACCENT = '#b4532a'
const MUTED = '#8a8175'

type ObjectProps = {
  active: boolean
  motionEnabled: boolean
  pointer: { x: number; y: number }
}

function useIdleSpin(enabled: boolean, speed: number) {
  const ref = useRef<Group>(null)
  useFrame((_, delta) => {
    if (!enabled || !ref.current) {
      return
    }
    ref.current.rotation.y += delta * speed
  })
  return ref
}

export function TravelObject({ active, motionEnabled, pointer }: ObjectProps) {
  const ref = useIdleSpin(motionEnabled, active ? 0.18 : 0.08)

  return (
    <group
      ref={ref}
      position={[1.55, 1.35, 0]}
      rotation={[0.35 + pointer.y * 0.1, 0.4 + pointer.x * 0.14, 0.08]}
      scale={active ? 0.78 : 0.62}
    >
      <mesh>
        <sphereGeometry args={[1.05, 28, 20]} />
        <meshBasicMaterial color={INK} wireframe transparent opacity={active ? 0.5 : 0.22} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.2, 0.3]}>
        <torusGeometry args={[1.42, 0.012, 8, 80]} />
        <meshBasicMaterial color={active ? ACCENT : MUTED} transparent opacity={active ? 0.9 : 0.4} />
      </mesh>
      <mesh rotation={[0.4, 0.8, 0.2]}>
        <torusGeometry args={[1.28, 0.008, 8, 64]} />
        <meshBasicMaterial color={INK} transparent opacity={0.28} />
      </mesh>
      <mesh position={[0, 1.22, 0]} rotation={[0, 0, -0.4]}>
        <coneGeometry args={[0.08, 0.28, 8]} />
        <meshBasicMaterial color={ACCENT} />
      </mesh>
    </group>
  )
}

export function CodeObject({ active, motionEnabled, pointer }: ObjectProps) {
  const ref = useIdleSpin(motionEnabled, active ? 0.14 : 0.06)
  const nodes = useMemo(
    () =>
      [
        [0.7, 0.4, 0.3],
        [-0.65, 0.5, 0.2],
        [0.2, -0.7, 0.45],
        [-0.35, -0.25, -0.7],
        [0.55, -0.15, -0.55],
        [-0.1, 0.75, -0.35],
      ] as [number, number, number][],
    [],
  )

  const lineGeometry = useMemo(() => {
    const geometry = new BufferGeometry()
    const points: number[] = []
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i]
      const b = nodes[(i + 1) % nodes.length]
      const c = nodes[(i + 2) % nodes.length]
      points.push(...a, ...b, ...a, ...c)
    }
    geometry.setAttribute('position', new Float32BufferAttribute(points, 3))
    return geometry
  }, [nodes])

  return (
    <group
      ref={ref}
      position={[2.55, 0.05, -0.2]}
      rotation={[0.4 + pointer.y * 0.08, -0.5 + pointer.x * 0.12, 0.15]}
      scale={active ? 0.74 : 0.58}
    >
      <mesh>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshBasicMaterial color={INK} wireframe transparent opacity={active ? 0.52 : 0.22} />
      </mesh>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color={active ? ACCENT : MUTED} transparent opacity={active ? 0.8 : 0.35} />
      </lineSegments>
      {nodes.map((position) => (
        <mesh key={position.join(',')} position={position}>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshBasicMaterial color={active ? ACCENT : INK} />
        </mesh>
      ))}
    </group>
  )
}

export function InvestObject({ active, motionEnabled, pointer }: ObjectProps) {
  const ref = useIdleSpin(motionEnabled, active ? 0.1 : 0.04)
  const heights = [0.55, 0.95, 0.7, 1.25, 0.85, 1.1]
  const curve = useMemo(() => {
    const points = heights.map(
      (height, index) => new Vector3(-1.15 + index * 0.46, height + 0.18, 0.15),
    )
    return new CatmullRomCurve3(points)
  }, [])

  return (
    <group
      ref={ref}
      position={[1.85, -1.55, 0.1]}
      rotation={[0.18 + pointer.y * 0.06, 0.55 + pointer.x * 0.1, 0]}
      scale={active ? 0.72 : 0.56}
    >
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[2.8, 0.05, 0.7]} />
        <meshBasicMaterial color={INK} transparent opacity={active ? 0.4 : 0.2} />
      </mesh>
      {heights.map((height, index) => (
        <mesh key={height + index} position={[-1.15 + index * 0.46, height / 2, 0]}>
          <boxGeometry args={[0.22, height, 0.22]} />
          <meshBasicMaterial
            color={index === 3 && active ? ACCENT : INK}
            transparent
            opacity={active ? 0.62 : 0.28}
          />
        </mesh>
      ))}
      <mesh>
        <tubeGeometry args={[curve, 48, 0.025, 8, false]} />
        <meshBasicMaterial color={active ? ACCENT : MUTED} />
      </mesh>
    </group>
  )
}

export function InterestSculpture({
  interest,
  motionEnabled,
  pointer,
  scroll,
}: {
  interest: InterestId
  motionEnabled: boolean
  pointer: { x: number; y: number }
  scroll: number
}) {
  const { size } = useThree()
  const compact = size.width < 768
  const scale = compact ? 0.72 : 1
  const x = compact ? 0.55 : 1.85

  return (
    <group
      position={[x, 0.1 - scroll * 0.35, 0]}
      rotation={[0, pointer.x * 0.04, 0]}
      scale={scale}
    >
      <TravelObject
        active={interest === 'traveling'}
        motionEnabled={motionEnabled}
        pointer={pointer}
      />
      <CodeObject
        active={interest === 'coding'}
        motionEnabled={motionEnabled}
        pointer={pointer}
      />
      <InvestObject
        active={interest === 'investing'}
        motionEnabled={motionEnabled}
        pointer={pointer}
      />
    </group>
  )
}
