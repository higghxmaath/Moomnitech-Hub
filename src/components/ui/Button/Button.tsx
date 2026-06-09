import { forwardRef, type Ref, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/utils/cn'
import type { WithChildren, WithClassName } from '@/types'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark' | 'glow' | 'outline-light'
type ButtonSize = 'sm' | 'md' | 'lg'

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-brand-sky text-white hover:bg-brand-sky-dark focus-visible:ring-brand-sky/50',
  secondary:
    'border-2 border-brand-sky text-brand-sky bg-transparent hover:bg-brand-sky/10 focus-visible:ring-brand-sky/50',
  ghost: 'text-brand-sky bg-transparent hover:bg-brand-sky/10 focus-visible:ring-brand-sky/50',
  dark: 'bg-brand-black text-white hover:bg-gray-800 focus-visible:ring-gray-500/50',
  glow: 'bg-gradient-to-b from-brand-sky-light to-brand-sky text-white shadow-[0_4px_0_#0284c7,0_8px_20px_rgba(0,191,255,0.35)] hover:translate-y-0.5 hover:shadow-[0_2px_0_#0284c7,0_4px_16px_rgba(0,191,255,0.45)] active:translate-y-1 active:shadow-[0_0_0_#0284c7] transition-all duration-200 focus-visible:ring-brand-sky/50',
  'outline-light':
    'border-2 border-white/40 text-white bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/60 focus-visible:ring-white/30',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-body-sm',
  md: 'px-6 py-2.5 text-body-md',
  lg: 'px-8 py-3 text-body-lg',
}

type BaseButtonProps = WithChildren &
  WithClassName & {
    variant?: ButtonVariant
    size?: ButtonSize
    disabled?: boolean
  }

type ButtonAsButton = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
    to?: undefined
  }

type ButtonAsLink = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
    to?: undefined
  }

type ButtonAsRouterLink = BaseButtonProps &
  Omit<LinkProps, 'className'> & {
    to: string
    href?: undefined
  }

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsRouterLink

const baseStyles =
  'font-display inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    { variant = 'primary', size = 'md', className, children, disabled, href, to, ...props },
    ref
  ) => {
    const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className)

    if (to) {
      return (
        <Link
          ref={ref as Ref<HTMLAnchorElement>}
          to={to}
          className={classes}
          {...(props as Omit<LinkProps, 'className' | 'to'>)}
        >
          {children}
        </Link>
      )
    }

    if (href) {
      return (
        <a
          ref={ref as Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      )
    }

    return (
      <button
        ref={ref as Ref<HTMLButtonElement>}
        type="button"
        disabled={disabled}
        className={classes}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
