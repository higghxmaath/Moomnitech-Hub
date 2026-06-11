import { useCounter } from '@/hooks/useCounter'
import { cn } from '@/lib/utils/cn'

const barHeights = ['h-5', 'h-8', 'h-6', 'h-11', 'h-7', 'h-9']
const activeBar = 3

type ComplianceWidgetProps = {
  variant?: 'light' | 'hero'
}

export function ComplianceWidget({ variant = 'light' }: ComplianceWidgetProps) {
  const score = useCounter({ target: 94.2, decimals: 1 })
  const isHero = variant === 'hero'

  return (
    <div
      className={cn(
        'overflow-hidden rounded-3xl border shadow-lg',
        isHero
          ? 'border-brand-border bg-brand-navy-dark'
          : 'border-gray-200 bg-white shadow-sm',
      )}
    >
      <div className={cn('border-b px-5 py-3.5', isHero ? 'border-brand-border' : 'border-gray-200')}>
        <div className="flex items-center justify-between">
          <span className={cn('text-sm', isHero ? 'text-brand-cream/70' : 'text-brand-ink-muted')}>
            CertumPro GRC, Control Center
          </span>
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand-mint/90" />
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <span
            className={cn(
              'text-[10px] font-semibold tracking-widest',
              isHero ? 'text-brand-cream/50' : 'text-brand-ink-muted',
            )}
          >
            COMPLIANCE SCORE
          </span>
          <span className="rounded-full bg-brand-mint-dim px-2 py-0.5 text-[10px] font-medium text-brand-mint">
            On Track
          </span>
        </div>

        <p className={cn('text-4xl font-semibold tracking-tight', isHero ? 'text-white' : 'text-brand-ink')}>
          {score}%
        </p>

        <div className="mt-5 flex items-end gap-1">
          {barHeights.map((h, i) => (
            <div
              key={i}
              className={cn(
                'w-3.5 rounded-t-sm',
                h,
                i === activeBar
                  ? 'bg-brand-amber-warm'
                  : isHero
                    ? 'bg-brand-muted'
                    : 'bg-gray-200',
              )}
            />
          ))}
        </div>

        {isHero ? (
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-brand-border bg-brand-surface px-3 py-2.5">
              <p className="text-[10px] font-semibold tracking-widest text-brand-cream/50">OPEN RISKS</p>
              <p className="mt-0.5 text-lg font-semibold text-white">3</p>
            </div>
            <div className="rounded-xl border border-brand-border bg-brand-surface px-3 py-2.5">
              <p className="text-[10px] font-semibold tracking-widest text-brand-cream/50">AUDITS DUE</p>
              <p className="mt-0.5 text-lg font-semibold text-white">2</p>
            </div>
          </div>
        ) : (
          <div className="mt-5 flex gap-6 font-mono text-[10px] text-brand-ink-muted">
            <span>OPEN ISSUES: 3</span>
            <span>AUDITS DUE: 2</span>
          </div>
        )}
      </div>
    </div>
  )
}
