import { type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import type { Solution } from '@/data/solutions'
import { cn } from '@/lib/utils/cn'

type SolutionImageProps = {
  solution: Solution
  reducedMotion?: boolean
  className?: string
}

export function SolutionImage({ solution, reducedMotion, className }: SolutionImageProps) {
  return (
    <div
      className={cn('solution-image relative mx-auto w-full max-w-lg lg:max-w-none', className)}
      style={{ '--solution-accent': solution.accent } as CSSProperties}
    >
      <div className="solution-image-orb solution-image-orb--1" aria-hidden />
      <div className="solution-image-orb solution-image-orb--2" aria-hidden />

      <div className="solution-image-frame relative overflow-hidden rounded-3xl">
        <motion.img
          src={solution.image}
          alt={`${solution.title} — professionals at work`}
          className="aspect-[4/3] h-full w-full object-cover"
          animate={reducedMotion ? undefined : { scale: [1, 1.04, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          loading="lazy"
        />
        <div className="solution-image-overlay pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <span
            className="font-display inline-block rounded-full border border-white/20 bg-brand-navy/70 px-4 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm sm:text-xs"
          >
            {solution.title}
          </span>
        </div>
      </div>
    </div>
  )
}
