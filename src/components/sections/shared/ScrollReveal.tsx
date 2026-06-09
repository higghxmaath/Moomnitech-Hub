import { type CSSProperties, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { staggerContainer, defaultTransition } from '@/lib/animations/framerVariants'
import { cn } from '@/lib/utils/cn'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={staggerContainer}
      transition={{ ...defaultTransition, delayChildren: delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

type ScrollRevealItemProps = {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export function ScrollRevealItem({ children, className, style }: ScrollRevealItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: { opacity: 1, y: 0, transition: defaultTransition },
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
