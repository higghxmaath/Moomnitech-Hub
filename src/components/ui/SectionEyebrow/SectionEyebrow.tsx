import { cn } from '@/lib/utils/cn'

type EyebrowTone = 'teal' | 'sky' | 'mint' | 'coral' | 'amber'

type SectionEyebrowProps = {
  children: React.ReactNode
  className?: string
  tone?: EyebrowTone
}

const toneClasses: Record<EyebrowTone, string> = {
  teal: 'text-brand-teal',
  sky: 'text-brand-sky',
  mint: 'text-brand-mint-light',
  coral: 'text-brand-coral',
  amber: 'text-brand-amber-warm',
}

const eyebrowBase = 'text-xs font-semibold uppercase tracking-[0.15em]'

export function SectionEyebrow({ children, className, tone = 'teal' }: SectionEyebrowProps) {
  return (
    <p className={cn(eyebrowBase, toneClasses[tone], className)}>
      {children}
    </p>
  )
}
