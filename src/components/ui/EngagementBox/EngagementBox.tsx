import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'

type EngagementBoxProps = {
  label: string
  rows: readonly string[]
  dotClass?: string
}

const boxBase = 'mt-8 rounded-xl border border-gray-200 bg-white p-4'

export function EngagementBox({ label, rows, dotClass = 'bg-brand-teal' }: EngagementBoxProps) {
  return (
    <div className={boxBase}>
      <SectionEyebrow tone="teal" className="mb-3">
        {label}
      </SectionEyebrow>
      <ul className="space-y-2">
        {rows.map((row) => (
          <li key={row} className="flex items-start gap-2 text-sm text-brand-ink-muted">
            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`} />
            {row}
          </li>
        ))}
      </ul>
    </div>
  )
}
