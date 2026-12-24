import { useRef, useState, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Group } from 'three'
import type { InterestId } from '../data/portfolio'

type ObjectProps = {
  active: boolean
  hovered: boolean
  motionEnabled: boolean
  spin: number
  onHover: (id: InterestId | null) => void
  onSelect: (id: InterestId) => void
  onDrag: (deltaX: number) => void
}

function InteractiveShell({
  id,
  position,
  active,
  hovered,
  motionEnabled,
  spin,
  onHover,
  onSelect,
  onDrag,
  children,
}: ObjectProps & {
  id: InterestId
  position: [number, number, number]
  children: ReactNode
}) {
  const ref = useRef<Group>(null)
  const drag = useRef<{ active: boolean; x: number }>({ active: false, x: 0 })
  const idle = useRef(0)
  const targetScale = (active ? 1.08 : 0.92) * (hovered ? 1.06 : 1)

  useFrame((_, delta) => {
    if (!ref.current) {
      return
    }
    const current = ref.current.scale.x
    const next = current + (targetScale - current) * Math.min(1, delta * 8)
    ref.current.scale.setScalar(next)
    if (motionEnabled && !drag.current.active) {
      idle.current += delta * (active ? 0.35 : 0.12)
    }
    ref.current.rotation.y = idle.current + spin
    ref.current.position.y =
      position[1] + (hovered && motionEnabled ? Math.sin(performance.now() / 180) * 0.04 : 0)
  })

  return (
    <group
      ref={ref}
      position={position}
      onPointerOver={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation()
        onHover(id)
      }}
      onPointerOut={() => onHover(null)}
      onPointerDown={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation()
        drag.current = { active: true, x: event.clientX }
        onSelect(id)
      }}
      onPointerMove={(event: ThreeEvent<PointerEvent>) => {
        if (!drag.current.active) {
          return
        }
        const deltaX = event.clientX - drag.current.x
        drag.current.x = event.clientX
        onDrag(deltaX * 0.01)
      }}
      onPointerUp={() => {
        drag.current.active = false
      }}
      onPointerLeave={() => {
        drag.current.active = false
        onHover(null)
      }}
    >
      {children}
    </group>
  )
}

export function TravelObject(props: ObjectProps) {
  return (
    <InteractiveShell id="traveling" position={[-1.62, 0.15, 0]} {...props}>
      <mesh position={[0, -0.85, 0]}>
        <cylinderGeometry args={[0.42, 0.5, 0.12, 24]} />
        <meshStandardMaterial color="#1f2937" metalness={0.35} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.5, 12]} />
        <meshStandardMaterial color="#9ca3af" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.72, 32, 24]} />
        <meshStandardMaterial color="#0f8a7a" metalness={0.15} roughness={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.73, 0.018, 10, 48]} />
        <meshStandardMaterial color="#ecfeff" metalness={0.2} roughness={0.4} />
      </mesh>
      <mesh rotation={[0.2, 0.4, 0.1]}>
        <torusGeometry args={[0.86, 0.02, 10, 48]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.4} roughness={0.3} />
      </mesh>
    </InteractiveShell>
  )
}

export function CodeObject(props: ObjectProps) {
  return (
    <InteractiveShell id="coding" position={[0.05, -0.05, 0.1]} {...props}>
      <mesh position={[0, -0.28, 0]}>
        <boxGeometry args={[1.15, 0.28, 1.15]} />
        <meshStandardMaterial color="#1f4fff" metalness={0.2} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.92, 0.32, 0.92]} />
        <meshStandardMaterial color="#dbe4ff" metalness={0.05} roughness={0.45} />
      </mesh>
      <mesh position={[0.55, 0.28, 0.35]}>
        <boxGeometry args={[0.22, 0.22, 0.22]} />
        <meshStandardMaterial color="#111318" metalness={0.3} roughness={0.4} />
      </mesh>
      <mesh position={[-0.5, 0.22, -0.3]}>
        <boxGeometry args={[0.18, 0.18, 0.18]} />
        <meshStandardMaterial color="#0f8a7a" metalness={0.25} roughness={0.4} />
      </mesh>
      <mesh position={[0.15, 0.42, -0.42]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#d97706" metalness={0.3} roughness={0.35} />
      </mesh>
    </InteractiveShell>
  )
}

export function InvestObject(props: ObjectProps) {
  const bars = [
    { h: 0.55, color: '#94a3b8' },
    { h: 0.9, color: '#64748b' },
    { h: 0.7, color: '#94a3b8' },
    { h: 1.2, color: '#d97706' },
    { h: 0.82, color: '#64748b' },
  ]

  return (
    <InteractiveShell id="investing" position={[1.62, -0.15, 0]} {...props}>
      <mesh position={[0, -0.72, 0]}>
        <boxGeometry args={[1.7, 0.1, 0.7]} />
        <meshStandardMaterial color="#111318" metalness={0.25} roughness={0.45} />
      </mesh>
      {bars.map((bar, index) => (
        <group key={bar.h + index} position={[-0.64 + index * 0.32, -0.67 + bar.h / 2, 0]}>
          <mesh>
            <boxGeometry args={[0.2, bar.h, 0.2]} />
            <meshStandardMaterial color={bar.color} metalness={0.2} roughness={0.4} />
          </mesh>
          <mesh position={[0, bar.h / 2 + 0.08, 0]}>
            <boxGeometry args={[0.04, 0.16, 0.04]} />
            <meshStandardMaterial color="#111318" />
          </mesh>
        </group>
      ))}
    </InteractiveShell>
  )
}

export function InterestSculpture({
  interest,
  hovered,
  motionEnabled,
  spins,
  onHover,
  onSelect,
  onDrag,
}: {
  interest: InterestId
  hovered: InterestId | null
  motionEnabled: boolean
  spins: Record<InterestId, number>
  onHover: (id: InterestId | null) => void
  onSelect: (id: InterestId) => void
  onDrag: (id: InterestId, delta: number) => void
}) {
  const shared = {
    motionEnabled,
    onHover,
    onSelect,
  }

  return (
    <group position={[0, 0.28, 0]} scale={0.78}>
      <TravelObject
        {...shared}
        active={interest === 'traveling'}
        hovered={hovered === 'traveling'}
        spin={spins.traveling}
        onDrag={(delta) => onDrag('traveling', delta)}
      />
      <CodeObject
        {...shared}
        active={interest === 'coding'}
        hovered={hovered === 'coding'}
        spin={spins.coding}
        onDrag={(delta) => onDrag('coding', delta)}
      />
      <InvestObject
        {...shared}
        active={interest === 'investing'}
        hovered={hovered === 'investing'}
        spin={spins.investing}
        onDrag={(delta) => onDrag('investing', delta)}
      />
    </group>
  )
}

export function useSpinState() {
  return useState<Record<InterestId, number>>({
    traveling: 0,
    coding: 0,
    investing: 0,
  })
}
