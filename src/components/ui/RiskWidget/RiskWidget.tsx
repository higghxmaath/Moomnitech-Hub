const cardBase = 'rounded-3xl border border-brand-border bg-brand-surface p-6'

const risks = [
  { title: 'Vendor data access review', meta: 'IT Security · Due in 4 days', dot: 'bg-red-500' },
  { title: 'ISO 27001 internal audit', meta: 'Compliance · 60% Complete', dot: 'bg-amber-400' },
  { title: 'Quarterly board risk report', meta: 'Risk Committee · On track', dot: 'bg-brand-mint' },
]

function ComplianceRing() {
  const radius = 36
  const circumference = 2 * Math.PI * radius
  const percent = 94.2
  const offset = circumference - (percent / 100) * circumference

  return (
    <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden>
      <circle cx="44" cy="44" r={radius} fill="none" stroke="#3D3D3D" strokeWidth="6" />
      <circle
        cx="44"
        cy="44"
        r={radius}
        fill="none"
        stroke="#10b981"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 44 44)"
      />
    </svg>
  )
}

export function RiskWidget() {
  return (
    <div className={cardBase}>
      <div className="mb-4 flex items-center justify-between border-b border-brand-border pb-4">
        <span className="text-sm font-medium text-white">Risk Register</span>
        <span className="flex items-center gap-1.5 text-xs text-red-400">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
          3 high priority
        </span>
      </div>

      <ul className="space-y-4">
        {risks.map((risk) => (
          <li key={risk.title} className="flex gap-3">
            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${risk.dot}`} />
            <div>
              <p className="text-sm text-brand-cream/80">{risk.title}</p>
              <p className="text-xs text-brand-cream/40">{risk.meta}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between border-t border-brand-border pt-6">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-brand-cream/50">
            OVERALL COMPLIANCE
          </p>
          <p className="text-4xl font-semibold tracking-tight text-white">94.2%</p>
        </div>
        <ComplianceRing />
      </div>
    </div>
  )
}
