import { useEffect, useState } from 'react'

function formatBayAreaTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  }).format(date)
}

export function useBayAreaClock(): string {
  const [label, setLabel] = useState(() => formatBayAreaTime(new Date()))

  useEffect(() => {
    const tick = () => setLabel(formatBayAreaTime(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return label
}
