import { useEffect, useState } from 'react'

type UseCounterOptions = {
  target: number
  duration?: number
  decimals?: number
  enabled?: boolean
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useCounter({ target, duration = 1200, decimals = 1, enabled = true }: UseCounterOptions) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled) return

    if (prefersReducedMotion()) {
      setValue(target)
      return
    }

    let startTime: number | null = null
    let frameId = 0

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Number((target * eased).toFixed(decimals)))

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      }
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [target, duration, decimals, enabled])

  return value
}
