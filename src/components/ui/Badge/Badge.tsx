import { cn } from '@/lib/utils/cn'

type BadgeProps = {
  children: React.ReactNode
  variant?: 'pill' | 'category' | 'warm'
  className?: string
}

const pillBase =
  'inline-flex items-center gap-2 rounded-full border border-brand-accent-dim bg-brand-accent-dim px-3 py-1 text-xs text-brand-sky-dark'

const warmBase =
  'inline-flex items-center gap-2 rounded-full border border-brand-amber-dim bg-brand-amber-dim px-3 py-1 text-xs font-medium text-brand-amber-warm'

const categoryBase =
  'rounded-full border border-gray-200 px-3 py-1 text-[10px] uppercase tracking-widest text-brand-ink-muted'

export function Badge({ children, variant = 'warm', className }: BadgeProps) {
  const base =
    variant === 'warm' ? warmBase : variant === 'pill' ? pillBase : categoryBase

  return <span className={cn(base, className)}>{children}</span>
}
