import { useEffect, useState } from 'react'

export type PointerState = {
  x: number
  y: number
}

export function usePointerAndScroll(enabled: boolean) {
  const [pointer, setPointer] = useState<PointerState>({ x: 0, y: 0 })
  const [scroll, setScroll] = useState(0)

  useEffect(() => {
    if (!enabled) {
      return
    }

    const onPointer = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = (event.clientY / window.innerHeight) * 2 - 1
      setPointer({ x, y })
    }

    const onScroll = () => {
      const max = Math.max(document.body.scrollHeight - window.innerHeight, 1)
      setScroll(window.scrollY / max)
    }

    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [enabled])

  return { pointer, scroll }
}
