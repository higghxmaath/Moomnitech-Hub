import { cn } from '@/lib/utils/cn'

type BrandMarkProps = {
  className?: string
  variant?: 'light' | 'dark' | 'footer'
}

export function BrandMark({ className = '', variant = 'light' }: BrandMarkProps) {
  const wordmarkColor = variant === 'light' ? 'text-brand-ink' : 'text-white'
  const hubColor =
    variant === 'footer'
      ? 'text-gray-400'
      : variant === 'dark'
        ? 'text-brand-sky-light'
        : 'text-brand-ink-muted'

  const logo = (
    <img
      src="/brand/moomnitech-mark.png"
      alt=""
      className={cn('object-contain', variant === 'footer' ? 'h-7 w-7' : 'h-9 w-9')}
      aria-hidden
    />
  )

  return (
    <div className={cn('flex items-center gap-3', className)}>
      {variant === 'footer' ? (
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
          {logo}
        </div>
      ) : (
        logo
      )}
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            variant === 'footer' ? 'text-base font-bold' : 'text-sm font-semibold',
            wordmarkColor,
          )}
        >
          Mo-Omnitech
        </span>
        <span className={cn('mt-0.5 text-[10px] font-medium tracking-[0.2em]', hubColor)}>HUB</span>
      </div>
    </div>
  )
}
