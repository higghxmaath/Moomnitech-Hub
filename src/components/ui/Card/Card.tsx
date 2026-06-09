import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'
import { staggerItem } from '@/lib/animations/framerVariants'
import type { WithChildren, WithClassName } from '@/types'

type CardVariant = 'default' | 'elevated' | 'dark'

type CardProps = WithChildren &
  WithClassName & {
    variant?: CardVariant
    title?: string
    description?: string
    icon?: ReactNode
    footer?: ReactNode
    animate?: boolean
  }

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-white border border-gray-200 text-brand-black',
  elevated: 'bg-white shadow-lg text-brand-black',
  dark: 'bg-brand-navy text-white border border-blue-900/30',
}

export function Card({
  variant = 'default',
  title,
  description,
  icon,
  footer,
  className,
  children,
  animate = true,
}: CardProps) {
  const content = (
    <div
      className={cn(
        'flex flex-col gap-4 rounded-xl p-6 transition-shadow duration-300 hover:shadow-md',
        variantStyles[variant],
        className
      )}
    >
      {icon && <div className="text-brand-sky">{icon}</div>}
      {(title || description) && (
        <div className="flex flex-col gap-2">
          {title && <h3 className="text-heading-md font-semibold">{title}</h3>}
          {description && (
            <p
              className={cn('text-body-md', variant === 'dark' ? 'text-gray-300' : 'text-gray-600')}
            >
              {description}
            </p>
          )}
        </div>
      )}
      {children}
      {footer && <div className="mt-auto pt-2">{footer}</div>}
    </div>
  )

  if (!animate) return content

  return (
    <motion.div variants={staggerItem} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      {content}
    </motion.div>
  )
}
