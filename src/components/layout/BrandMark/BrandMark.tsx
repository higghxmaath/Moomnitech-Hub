import { Link } from 'react-router-dom'
import logo from '@/assets/logo.png'
import { siteConfig } from '@/data/site'
import { cn } from '@/lib/utils/cn'

type BrandMarkProps = {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md'
  onClick?: () => void
  className?: string
}

const sizeStyles = {
  sm: {
    pill: 'px-2 py-1.5',
    logo: 'h-7 w-auto sm:h-8 md:h-9',
    divider: 'h-9',
    name: 'text-[0.65rem] sm:text-xs md:text-sm md:tracking-[0.16em]',
    hub: 'text-[0.6rem] sm:text-[0.65rem] md:text-xs md:tracking-[0.48em]',
  },
  md: {
    pill: 'px-2.5 py-2',
    logo: 'h-10 w-auto sm:h-11',
    divider: 'h-11',
    name: 'text-xs sm:text-sm tracking-[0.14em] sm:tracking-[0.16em]',
    hub: 'text-[0.65rem] sm:text-xs tracking-[0.42em] sm:tracking-[0.48em]',
  },
} as const

export function BrandMark({
  variant = 'dark',
  size = 'sm',
  onClick,
  className,
}: BrandMarkProps) {
  const isLight = variant === 'light'
  const styles = sizeStyles[size]

  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('group flex min-w-0 items-center gap-2.5 sm:gap-3', className)}
      aria-label={siteConfig.name}
    >
      <span
        className={cn(
          'inline-flex shrink-0 rounded-xl shadow-md ring-1 transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-lg',
          styles.pill,
          isLight
            ? 'bg-white/90 ring-brand-sky-vivid/25 group-hover:ring-brand-sky-vivid/45'
            : 'bg-white ring-brand-sky-vivid/20 group-hover:ring-brand-sky-vivid/40',
        )}
      >
        <img src={logo} alt="" className={styles.logo} />
      </span>

      <span
        className={cn(
          'brand-mark-divider hidden w-px shrink-0 sm:block',
          styles.divider,
          isLight ? 'brand-mark-divider--light' : 'brand-mark-divider--dark',
        )}
        aria-hidden
      />

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            'font-display truncate font-bold tracking-[0.14em]',
            styles.name,
            isLight ? 'text-brand-navy' : 'text-white',
          )}
        >
          MO-OMNITECH
        </span>
        <span className={cn('brand-mark-hub mt-0.5 font-semibold', styles.hub)}>HUB</span>
      </span>
    </Link>
  )
}
