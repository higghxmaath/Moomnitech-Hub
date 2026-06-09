import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import {
  PRODUCT_ROTATE_DURATION_MS,
  products,
  productsSection,
} from '@/data/products'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'
import { DeviceMockup } from './DeviceMockup'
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

function ProductProgress({ durationMs, productId }: { durationMs: number; productId: string }) {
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
  }, [durationMs, productId])

  return (
    <div className="h-1 overflow-hidden rounded-full bg-gray-200">
      <div
        className="h-full rounded-full bg-brand-sky-vivid transition-none"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}

export function ProductsShowcaseSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const product = products[activeIndex]

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index)
    setPaused(true)
  }, [])

  useEffect(() => {
    if (reducedMotion || paused) return
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length)
    }, PRODUCT_ROTATE_DURATION_MS)
    return () => window.clearInterval(id)
  }, [reducedMotion, paused])

  return (
    <section className="relative bg-white py-20 lg:py-28">
      <Container>
        <ScrollReveal className="mb-10 text-center lg:mb-14">
          <ScrollRevealItem>
            <h2 className="font-display text-heading-lg mb-4 font-bold text-brand-black md:text-display-lg">
              {productsSection.title}
            </h2>
            <p className="text-body-lg mx-auto max-w-2xl text-gray-600">{productsSection.subtext}</p>
          </ScrollRevealItem>
        </ScrollReveal>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {products.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(index)}
              className={cn(
                'product-pill font-display rounded-full border px-4 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] transition-all duration-300 sm:text-xs',
                activeIndex === index
                  ? 'product-pill--active border-brand-sky-vivid/40 bg-blue-50 text-brand-sky-vivid shadow-sm'
                  : 'border-gray-200 bg-white text-gray-500 hover:border-brand-sky-vivid/25 hover:bg-blue-50/50 hover:text-brand-navy',
              )}
              style={
                activeIndex === index
                  ? ({ '--product-accent': item.accent } as CSSProperties)
                  : undefined
              }
              aria-current={activeIndex === index ? 'true' : undefined}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block transition-transform duration-300 hover:scale-[1.01]"
            aria-label={`Visit ${product.name} at ${product.domain}`}
          >
            <DeviceMockup product={product} />
          </a>

          <div className="relative min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={reducedMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col"
              >
                <p
                  className="font-display text-overline mb-3 font-semibold uppercase tracking-[0.2em]"
                  style={{ color: product.accent }}
                >
                  {product.domain}
                </p>
                <h3 className="font-display text-heading-md mb-2 font-bold text-brand-black md:text-heading-lg">
                  {product.name}
                </h3>
                <p
                  className="font-display mb-4 text-sm font-semibold uppercase tracking-[0.08em] text-gray-500"
                >
                  {product.tagline}
                </p>
                <p className="text-body-md mb-8 leading-relaxed text-gray-600">{product.description}</p>
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display inline-flex w-fit items-center gap-2 rounded-full border-2 border-brand-sky-vivid/35 bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-brand-navy transition-all duration-300 hover:border-brand-sky-vivid/60 hover:bg-blue-50 hover:gap-3"
                >
                  Visit site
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
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 20 4" />
                  </svg>
                </a>
              </motion.div>
            </AnimatePresence>

            {!paused && !reducedMotion && (
              <div className="mt-8">
                <ProductProgress
                  key={product.id}
                  productId={product.id}
                  durationMs={PRODUCT_ROTATE_DURATION_MS}
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
