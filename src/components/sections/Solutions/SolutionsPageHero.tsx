import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { solutionsHero } from '@/data/solutions'
import { defaultTransition } from '@/lib/animations/framerVariants'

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

export function SolutionsPageHero() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section className="home-section-dark relative overflow-hidden page-hero-padding">
      <div className="pointer-events-none absolute inset-0 hero-glow opacity-50" />
      <div className="solutions-hero-mesh pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute top-0 left-1/4 h-80 w-80 rounded-full bg-brand-sky-vivid/12 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-brand-sky-vivid/8 blur-3xl" />
      <div className="hero-film-grain pointer-events-none absolute inset-0" aria-hidden />

      <Container className="relative">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={defaultTransition}
        >
          <span className="font-display text-overline mb-5 block font-semibold uppercase tracking-[0.25em] text-brand-sky-vivid">
            {solutionsHero.overline}
          </span>
          <h1 className="font-display text-display-lg mb-3 font-bold text-white md:text-display-xl">
            {solutionsHero.title}
          </h1>
          <p className="font-display hero-headline-accent mb-6 text-heading-md font-bold md:text-heading-lg">
            {solutionsHero.titleAccent}
          </p>
          <p className="text-body-lg mx-auto max-w-2xl leading-relaxed text-gray-300">
            {solutionsHero.subtext}
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
