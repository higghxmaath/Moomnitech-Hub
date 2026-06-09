import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'
import { fadeIn, defaultTransition } from '@/lib/animations/framerVariants'
import type { Align, WithClassName } from '@/types'

type SectionHeadingProps = WithClassName & {
  overline?: string
  title: string
  description?: string
  align?: Align
  animate?: boolean
}

export function SectionHeading({
  overline,
  title,
  description,
  align = 'left',
  className,
  animate = true,
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  const content = (
    <div className={cn('flex flex-col gap-3', isCenter && 'items-center text-center', className)}>
      {overline && (
        <span className="text-overline font-semibold uppercase tracking-widest text-brand-sky">
          {overline}
        </span>
      )}
      <h2 className="text-heading-lg font-semibold text-brand-black">{title}</h2>
      {description && (
        <p className={cn('text-body-lg text-gray-600', isCenter && 'max-w-2xl')}>{description}</p>
      )}
    </div>
  )

  if (!animate) return content

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={fadeIn}
      transition={defaultTransition}
    >
      {content}
    </motion.div>
  )
}
