import { useEffect, useState } from 'react'

export function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') {
    return false
  }
  try {
    const canvas = document.createElement('canvas')
    const context =
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    return Boolean(context)
  } catch {
    return false
  }
}

export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    setSupported(detectWebGLSupport())
  }, [])

  return supported
}
