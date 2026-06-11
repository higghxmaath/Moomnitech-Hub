const widgetBase = 'mt-4 rounded-xl border border-gray-200 bg-white p-3 sm:p-5'

const stages = [
  { label: 'Gap Assessment', percent: 100, color: 'bg-brand-mint' },
  { label: 'Policy Development', percent: 100, color: 'bg-brand-mint' },
  { label: 'Control Implementation', percent: 75, color: 'bg-brand-mint-light' },
  { label: 'Internal Audit', percent: 40, color: 'bg-brand-mint-light/60' },
  { label: 'Certification Audit', percent: 0, color: 'bg-gray-200' },
]

export function IsoProgressWidget() {
  return (
    <div className={widgetBase}>
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-mint">
        ISO 27001 Implementation
      </p>
      <ul className="mt-4 space-y-3">
        {stages.map((stage) => (
          <li key={stage.label}>
            <div className="mb-1 flex justify-between text-xs text-brand-ink-muted">
              <span>{stage.label}</span>
              <span>{stage.percent}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-gray-200">
              <div
                className={`h-1.5 rounded-full ${stage.color}`}
                style={{ width: `${stage.percent}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
