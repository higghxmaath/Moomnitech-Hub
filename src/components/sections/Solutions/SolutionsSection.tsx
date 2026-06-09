import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import {
  SOLUTION_ROTATE_DURATION_MS,
  solutions,
  solutionsSection,
} from '@/data/solutions'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'
import { SolutionImage } from './SolutionImage'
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

function SolutionProgress({ durationMs, solutionId }: { durationMs: number; solutionId: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = performance.now()
    let frame: number

    const tick = (now: number) => {
      const elapsed = now - start
      setProgress(Math.min(elapsed / durationMs, 1))
      if (elapsed < durationMs) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [durationMs, solutionId])

  return (
    <div className="h-1 overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full bg-brand-sky-vivid transition-none"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}

export function SolutionsSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const solution = solutions[activeIndex]

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index)
    setPaused(true)
  }, [])

  useEffect(() => {
    if (reducedMotion || paused) return
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % solutions.length)
    }, SOLUTION_ROTATE_DURATION_MS)
    return () => window.clearInterval(id)
  }, [reducedMotion, paused])

  return (
    <section className="home-section-dark relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 hero-glow opacity-25" />
      <motion.div
        className="pointer-events-none absolute top-1/4 left-1/4 h-80 w-80 rounded-full blur-3xl"
        animate={{ backgroundColor: `${solution.accent}18` }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full blur-3xl"
        animate={{ backgroundColor: `${solution.accent}12` }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />

      <Container className="relative">
        <ScrollReveal className="mb-10 text-center lg:mb-14">
          <ScrollRevealItem>
            <h2 className="font-display text-heading-lg mb-4 font-bold text-white md:text-display-lg">
              {solutionsSection.title}
            </h2>
            <p className="text-body-lg mx-auto max-w-2xl text-gray-400">{solutionsSection.subtext}</p>
          </ScrollRevealItem>
        </ScrollReveal>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {solutions.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(index)}
              className={cn(
                'solution-pill font-display rounded-full border px-4 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] transition-all duration-300 sm:text-xs',
                activeIndex === index
                  ? 'solution-pill--active border-brand-sky-vivid/40 bg-brand-sky-vivid/10 text-brand-sky-vivid'
                  : 'border-white/10 bg-white/5 text-gray-400 hover:border-brand-sky-vivid/25 hover:bg-white/10 hover:text-white',
              )}
              style={
                activeIndex === index
                  ? ({ '--solution-accent': item.accent } as CSSProperties)
                  : undefined
              }
              aria-current={activeIndex === index ? 'true' : undefined}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={solution.id}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <SolutionImage solution={solution} reducedMotion={reducedMotion} />
            </motion.div>
          </AnimatePresence>

          <div className="relative min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={solution.id}
                initial={reducedMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col"
              >
                <p
                  className="font-display text-overline mb-3 font-semibold uppercase tracking-[0.2em]"
                  style={{ color: solution.accent }}
                >
                  {solution.shortLabel}
                </p>
                <h3 className="font-display text-heading-md mb-4 font-bold text-white md:text-heading-lg">
                  {solution.title}
                </h3>
                <p className="text-body-md mb-4 leading-relaxed text-gray-400">{solution.description}</p>

                {'bullets' in solution && solution.bullets && (
                  <ol className="mb-8 list-decimal space-y-2 pl-5 text-body-md text-gray-300">
                    {solution.bullets.map((bullet) => (
                      <li key={bullet} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ol>
                )}

                {!('bullets' in solution) && <div className="mb-8" />}

                <Link
                  to="/contact"
                  className="hero-cta-primary inline-flex w-fit items-center justify-center px-6 py-3"
                  style={{ '--cta-accent': solution.accent } as CSSProperties}
                >
                  Start a Project
                </Link>
              </motion.div>
            </AnimatePresence>

            {!paused && !reducedMotion && (
              <div className="mt-8">
                <SolutionProgress
                  key={solution.id}
                  solutionId={solution.id}
                  durationMs={SOLUTION_ROTATE_DURATION_MS}
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
