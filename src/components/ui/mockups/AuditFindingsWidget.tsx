const widgetBase = 'mt-4 rounded-xl border border-gray-200 bg-white p-3 sm:p-5'

const findings = [
  { severity: 'Critical', color: 'bg-red-500', title: 'Privileged access not reviewed', status: 'Open', badge: 'bg-red-50 text-red-600' },
  { severity: 'Medium', color: 'bg-amber-400', title: 'MFA not enforced on 3 systems', status: 'In Progress', badge: 'bg-amber-50 text-amber-600' },
  { severity: 'Low', color: 'bg-brand-sky', title: 'Patch cycle documentation gap', status: 'Resolved', badge: 'bg-brand-accent-dim text-brand-sky-dark' },
]

export function AuditFindingsWidget() {
  return (
    <div className={widgetBase}>
      <p className="text-xs font-semibold text-brand-ink-muted">Audit Findings Summary</p>
      <ul className="mt-4 space-y-3">
        {findings.map((f) => (
          <li key={f.title} className="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${f.color}`} />
              <span className="text-brand-ink-muted">{f.title}</span>
            </div>
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${f.badge}`}>
              {f.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
