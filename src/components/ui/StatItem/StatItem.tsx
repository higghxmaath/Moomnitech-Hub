type StatItemProps = {
  value: string
  label: string
}

export function StatItem({ value, label }: StatItemProps) {
  return (
    <div>
      <p className="text-4xl font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-1 text-xs text-brand-cream/50">{label}</p>
    </div>
  )
}
