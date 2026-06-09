import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { productsHero } from '@/data/products'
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

export function ProductsPageShowcase() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section className="home-section-dark relative overflow-hidden page-hero-padding">
      <div className="pointer-events-none absolute inset-0 hero-glow opacity-40" />
      <div className="products-hero-mesh pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-80 w-80 rounded-full bg-brand-sky-vivid/12 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-brand-sky-vivid/8 blur-3xl" />
      <div className="hero-film-grain pointer-events-none absolute inset-0" aria-hidden />

      <Container className="relative">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={defaultTransition}
        >
          <h1 className="font-display text-display-lg mb-3 font-bold text-white md:text-display-xl">
            {productsHero.title}
          </h1>
          <p className="font-display hero-headline-accent mb-5 text-heading-md font-bold md:text-heading-lg">
            {productsHero.titleAccent}
          </p>
          <p className="text-body-lg mx-auto max-w-2xl leading-relaxed text-gray-300">
            {productsHero.subtext}
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
