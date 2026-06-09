import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import {
  PILLAR_ROTATE_DURATION_MS,
  servicePillars,
  valuePillarsSection,
} from '@/data/services'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'
import { cn } from '@/lib/utils/cn'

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

export function ValuePillarsSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const pillar = servicePillars[activeIndex]

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index)
    setPaused(true)
  }, [])

  useEffect(() => {
    if (reducedMotion || paused) return
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % servicePillars.length)
    }, PILLAR_ROTATE_DURATION_MS)
    return () => window.clearInterval(id)
  }, [reducedMotion, paused])

  return (
    <section className="home-section-dark relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 hero-glow opacity-30" />

      <motion.div
        className="home-pillar-accent-orb pointer-events-none absolute top-1/4 left-1/4 h-80 w-80 rounded-full blur-3xl"
        animate={{ backgroundColor: `${pillar.accent}22` }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
      <motion.div
        className="home-pillar-accent-orb pointer-events-none absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full blur-3xl"
        animate={{ backgroundColor: `${pillar.accent}14` }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />

      <Container className="relative">
        <ScrollReveal className="mb-12 text-center lg:mb-16">
          <ScrollRevealItem>
            <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-sky-vivid">
              {valuePillarsSection.overline}
            </span>
            <h2 className="font-display text-heading-lg mb-4 font-bold text-white md:text-display-lg">
              {valuePillarsSection.title}
            </h2>
            <p className="text-body-lg mx-auto max-w-2xl text-gray-400">
              {valuePillarsSection.subtext}
            </p>
          </ScrollRevealItem>
        </ScrollReveal>

        {/* Mobile pillar pills */}
        <div className="mb-8 flex flex-wrap justify-center gap-2 lg:hidden">
          {servicePillars.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(index)}
              className={cn(
                'home-pillar-rail-item font-display rounded-full px-4 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] transition-all duration-300',
                activeIndex === index ? 'home-pillar-rail-item--active' : 'text-gray-400',
              )}
              style={
                activeIndex === index
                  ? ({ '--pillar-accent': item.accent } as CSSProperties)
                  : undefined
              }
              aria-current={activeIndex === index ? 'true' : undefined}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          {/* Featured panel */}
          <div className="relative min-h-[280px] sm:min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={pillar.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col"
              >
                <span
                  className="font-display mb-4 text-[4rem] font-bold leading-none text-white/10 sm:text-[5rem]"
                  aria-hidden
                >
                  0{activeIndex + 1}
                </span>
                <p
                  className="font-display text-overline mb-3 font-semibold uppercase tracking-[0.2em]"
                  style={{ color: pillar.accent }}
                >
                  {pillar.title}
                </p>
                <h3 className="home-pillar-feature font-display mb-4 font-bold text-white">
                  {pillar.headline}
                </h3>
                <p className="text-body-lg mb-6 font-medium text-gray-300">{pillar.hook}</p>
                <div className="mb-8 flex flex-wrap gap-2">
                  {pillar.outcomes.map((outcome) => (
                    <span
                      key={outcome}
                      className="font-display rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-gray-300"
                    >
                      {outcome}
                    </span>
                  ))}
                </div>
                <Link
                  to="/solutions"
                  className="font-display inline-flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-300 hover:gap-3"
                  style={{ color: pillar.accent }}
                >
                  Explore
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop pillar rail */}
          <nav
            className="hidden flex-col gap-3 lg:flex"
            aria-label="Value pillars"
          >
            {servicePillars.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(index)}
                className={cn(
                  'home-pillar-rail-item group relative flex items-center gap-4 rounded-xl border px-6 py-5 text-left transition-all duration-300',
                  activeIndex === index
                    ? 'home-pillar-rail-item--active border-white/20 bg-white/5'
                    : 'border-transparent bg-transparent text-gray-500 hover:border-white/10 hover:bg-white/5 hover:text-gray-300',
                )}
                style={
                  activeIndex === index
                    ? ({ '--pillar-accent': item.accent } as CSSProperties)
                    : undefined
                }
                aria-current={activeIndex === index ? 'true' : undefined}
              >
                <span
                  className={cn(
                    'font-display text-2xl font-bold transition-colors duration-300',
                    activeIndex === index ? 'text-white/20' : 'text-white/10',
                  )}
                >
                  0{index + 1}
                </span>
                <div>
                  <span
                    className="font-display block text-[0.6875rem] font-semibold uppercase tracking-[0.15em]"
                    style={activeIndex === index ? { color: item.accent } : undefined}
                  >
                    {item.shortLabel}
                  </span>
                  <span
                    className={cn(
                      'font-display mt-0.5 block text-sm font-semibold',
                      activeIndex === index ? 'text-white' : 'text-gray-500',
                    )}
                  >
                    {item.title}
                  </span>
                </div>
                {activeIndex === index && !reducedMotion && (
                  <motion.span
                    className="absolute inset-x-6 bottom-0 h-0.5 rounded-full"
                    style={{ backgroundColor: item.accent }}
                    layoutId="pillar-rail-indicator"
                    transition={{ duration: 0.35 }}
                  />
                )}
              </button>
            ))}
          </nav>
        </div>
      </Container>
    </section>
  )
}
