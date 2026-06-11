import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils/cn'

type UseRevealOptions = {
  threshold?: number
  rootMargin?: string
  delay?: number
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useReveal(options: UseRevealOptions = {}) {
  const { threshold = 0.15, rootMargin = '0px', delay = 0 } = options
  const ref = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setIsVisible(true)
      return
    }

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  const className = cn(
    'transition-all duration-[600ms] ease-out',
    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
    delay > 0 && `delay-[${delay}ms]`,
  )

  return { ref, isVisible, className }
}
