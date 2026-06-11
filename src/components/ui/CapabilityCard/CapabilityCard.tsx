const cardBase =
  'flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 transition-colors hover:border-gray-300'

export function CapabilityCard({ label }: { label: string }) {
  return (
    <div className={cardBase}>
      <span className="text-sm text-brand-ink-muted">{label}</span>
      <span className="text-gray-300">→</span>
    </div>
  )
}
