import { useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { heroContent, heroCtas, HERO_SLIDE_DURATION_MS } from '@/data/hero'
import { servicePillars } from '@/data/services'
import { cn } from '@/lib/utils/cn'

type HeroContentProps = {
  activeSlide: number
  onSlideChange: (index: number) => void
  reducedMotion?: boolean
}

function SlideProgress({ durationMs }: { durationMs: number }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = performance.now()
    let frame: number

    const tick = (now: number) => {
      const elapsed = now - start
      setProgress(Math.min(elapsed / durationMs, 1))
      if (elapsed < durationMs) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [durationMs])

  return (
    <div className="mb-8 h-0.5 w-full max-w-md overflow-hidden rounded-full bg-gray-200">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-brand-sky-vivid to-brand-sky"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}

function HeroCtaGroup({ accent }: { accent: string }) {
  const [solutions, products] = heroCtas

  return (
    <motion.div
      className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-4 sm:flex-row sm:items-stretch sm:justify-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
    >
      <Link
        to={solutions.path}
        className="hero-cta-primary w-full sm:flex-1"
        style={{ '--cta-accent': accent } as CSSProperties}
      >
        <span>{solutions.label}</span>
        <svg
          className="hero-cta-primary__arrow h-4 w-4 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>

      <Link to={products.path} className="hero-cta-secondary--light w-full sm:flex-1">
        <svg
          className="relative z-[1] h-4 w-4 shrink-0 text-brand-sky-vivid"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
        <span className="relative z-[1]">{products.label}</span>
      </Link>
    </motion.div>
  )
}

export function HeroContent({
  activeSlide,
  onSlideChange,
  reducedMotion = false,
}: HeroContentProps) {
  const pillar = servicePillars[activeSlide]

  return (
    <div className="hero-content--light relative z-10 flex flex-col px-4 pb-10">
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.h1
          className="hero-headline font-display relative z-20 mb-6 w-full max-w-4xl shrink-0 font-bold sm:mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="hero-headline-line text-brand-navy">{heroContent.headline.line1}</span>
          <span className="hero-headline-line hero-headline-accent">{heroContent.headline.line2}</span>
        </motion.h1>

        <div className="hero-slide-area relative z-10 mb-6 w-full max-w-3xl sm:mb-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col items-center gap-3 px-1 sm:gap-4"
            >
              <span
                className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.18em] sm:text-overline sm:tracking-[0.2em]"
                style={{ color: pillar.accent }}
              >
                {pillar.shortLabel}
              </span>
              <h2 className="font-display text-heading-md max-w-2xl font-bold text-brand-navy sm:text-heading-lg md:text-display-lg">
                {pillar.title}
              </h2>
              <p className="text-body-md sm:text-body-lg mx-auto max-w-2xl leading-relaxed text-gray-600">
                {pillar.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 mb-8 flex flex-wrap items-center justify-center gap-2 sm:mb-10">
          {servicePillars.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSlideChange(index)}
              className={cn(
                'font-display rounded-full px-4 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] transition-all duration-300',
                activeSlide === index
                  ? 'bg-blue-50 text-brand-sky-vivid ring-1 ring-brand-sky-vivid/50 shadow-[0_0_20px_rgba(0,191,255,0.15)]'
                  : 'text-gray-500 hover:bg-blue-50/60 hover:text-brand-navy',
              )}
              aria-current={activeSlide === index ? 'true' : undefined}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>

        {!reducedMotion && (
          <SlideProgress key={activeSlide} durationMs={HERO_SLIDE_DURATION_MS} />
        )}
      </div>

      <HeroCtaGroup accent={pillar.accent} />

      <motion.div
        className="relative z-10 mt-8 flex flex-col items-center gap-2 text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <span className="font-display text-[0.625rem] uppercase tracking-[0.15em]">
          Scroll to explore
        </span>
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-brand-sky-vivid"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </motion.svg>
      </motion.div>
    </div>
  )
}
