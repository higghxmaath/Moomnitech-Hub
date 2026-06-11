const widgetBase = 'mt-4 rounded-xl border border-gray-200 bg-white p-3 sm:p-5'

const steps = [
  { label: 'Request submitted', status: 'complete' as const },
  { label: 'Auto-routed to compliance', status: 'complete' as const },
  { label: 'Pending manager sign-off', status: 'pending' as const },
  { label: 'Audit log generated', status: 'future' as const },
]

export function WorkflowPreviewWidget() {
  return (
    <div className={widgetBase}>
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-amber-warm">
        Vendor Review Workflow
      </p>
      <ul className="relative mt-4 space-y-4 pl-4">
        <div className="absolute bottom-2 left-[7px] top-2 border-l border-dashed border-gray-200" />
        {steps.map((step) => (
          <li key={step.label} className="relative flex items-center gap-3 text-xs sm:text-sm">
            {step.status === 'pending' ? (
              <span className="relative z-10 h-2 w-2 animate-pulse rounded-full bg-brand-amber-warm" />
            ) : (
              <span
                className={`relative z-10 h-2 w-2 rounded-full ${
                  step.status === 'complete' ? 'bg-brand-amber-warm' : 'border border-gray-300 bg-transparent'
                }`}
              />
            )}
            <span
              className={
                step.status === 'complete'
                  ? 'text-brand-amber-warm'
                  : step.status === 'pending'
                    ? 'text-brand-ink-muted'
                    : 'text-gray-400'
              }
            >
              {step.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
