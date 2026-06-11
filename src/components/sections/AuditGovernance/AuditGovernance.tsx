import { auditGovernanceSection } from '@/data/home'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { StatItem } from '@/components/ui/StatItem/StatItem'
import { RiskWidget } from '@/components/ui/RiskWidget/RiskWidget'
import { useReveal } from '@/hooks/useReveal'
import { btnOutlineLight } from '@/lib/theme/buttons'
import { darkSection, headingLg } from '@/lib/theme/sectionTheme'

const sectionBase = `py-24 lg:py-32 ${darkSection.bg}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'

export function AuditGovernance() {
  const { ref, className } = useReveal()

  return (
    <section className={sectionBase}>
      <div className={`${containerBase} grid grid-cols-1 items-center gap-16 lg:grid-cols-2`}>
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          <SectionEyebrow tone="mint">{auditGovernanceSection.eyebrow}</SectionEyebrow>
          <h2 className={`mt-4 ${headingLg} lg:text-6xl ${darkSection.heading}`}>
            {auditGovernanceSection.title}
          </h2>
          <p className={`mt-6 ${darkSection.muted}`}>{auditGovernanceSection.body}</p>

          <div className="mt-10 flex flex-wrap gap-10">
            {auditGovernanceSection.stats.map((stat) => (
              <StatItem key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>

          <a
            href={auditGovernanceSection.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 inline-flex ${btnOutlineLight}`}
          >
            {auditGovernanceSection.ctaLabel} →
          </a>
        </div>

        <RiskWidget />
      </div>
    </section>
  )
}
