import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HeroContent } from './HeroContent'
import { HERO_SLIDE_DURATION_MS } from '@/data/hero'
import { servicePillars } from '@/data/services'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}

function LightHeroBackground({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-white">
      <div className="absolute inset-0 hero-glow-light" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-white" />
      <motion.div
        className="pointer-events-none absolute top-1/4 left-1/3 h-96 w-96 rounded-full blur-3xl"
        animate={{ backgroundColor: `${accent}28` }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute right-1/4 bottom-1/3 h-72 w-72 rounded-full blur-3xl"
        animate={{ backgroundColor: `${accent}18` }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
      <div className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-brand-sky/10 blur-3xl" />
    </div>
  )
}

export function HeroSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [activeSlide, setActiveSlide] = useState(0)
  const accent = servicePillars[activeSlide]?.accent ?? '#00bfff'

  const handleSlideChange = useCallback((index: number) => {
    setActiveSlide(index)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % servicePillars.length)
    }, HERO_SLIDE_DURATION_MS)
    return () => window.clearInterval(id)
  }, [reducedMotion])

  return (
    <section className="hero-section hero-section--light relative min-h-[100svh] bg-white">
      <LightHeroBackground accent={accent} />

      <div className="relative z-10 pt-[calc(var(--navbar-height)+1rem)] sm:pt-[calc(var(--navbar-height)+1.25rem)]">
        <HeroContent
          activeSlide={activeSlide}
          onSlideChange={handleSlideChange}
          reducedMotion={reducedMotion}
        />
      </div>
    </section>
  )
}
