import { Link } from 'react-router-dom'
import type { SolutionDetail } from '@/data/solutions'
import { siteConfig } from '@/data/site'
import { CapabilityCard } from '@/components/ui/CapabilityCard/CapabilityCard'
import { EngagementBox } from '@/components/ui/EngagementBox/EngagementBox'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { AuditFindingsWidget } from '@/components/ui/mockups/AuditFindingsWidget'
import { IsoProgressWidget } from '@/components/ui/mockups/IsoProgressWidget'
import { WorkflowPreviewWidget } from '@/components/ui/mockups/WorkflowPreviewWidget'
import { useReveal } from '@/hooks/useReveal'
import { accent, lightSection, solutionAccent } from '@/lib/theme/sectionTheme'

const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'
const ctaBtn = `mt-6 inline-flex text-sm ${accent.link}`
const tagGroup = 'rounded-xl border border-gray-200 px-5 py-3 text-sm text-brand-ink-muted'

type SolutionDetailSectionProps = {
  solution: SolutionDetail
}

export function SolutionDetailSection({ solution }: SolutionDetailSectionProps) {
  const { ref, className } = useReveal()
  const bg = solution.bg === 'bg-brand-bg' ? lightSection.bg : lightSection.bgMuted
  const colors = solutionAccent[solution.id]

  const leftContent = solution.reverse ? (
    <RightColumn solution={solution} colors={colors} />
  ) : (
    <LeftColumn solution={solution} colors={colors} />
  )

  const rightContent = solution.reverse ? (
    <LeftColumn solution={solution} colors={colors} />
  ) : (
    <RightColumn solution={solution} colors={colors} />
  )

  return (
    <section id={solution.id} className={`border-b border-gray-200 py-24 ${bg}`}>
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`${containerBase} grid grid-cols-1 items-start gap-16 lg:grid-cols-2 ${className}`}
      >
        {leftContent}
        {rightContent}
      </div>
    </section>
  )
}

function LeftColumn({
  solution,
  colors,
}: {
  solution: SolutionDetail
  colors: (typeof solutionAccent)[keyof typeof solutionAccent]
}) {
  if (solution.id === 'iso-advisory') {
    return (
      <div>
        <div className="space-y-3">
          {solution.tagGroups?.map((group) => (
            <div key={group} className={tagGroup}>
              <span className={colors.text}>● </span>
              {group}
            </div>
          ))}
        </div>
        <IsoProgressWidget />
      </div>
    )
  }

  return (
    <div>
      <SectionEyebrow tone={solution.id === 'it-audit' ? 'sky' : 'amber'}>
        {solution.eyebrow}
      </SectionEyebrow>
      <h2 className={`mt-4 text-4xl ${lightSection.heading}`}>{solution.title}</h2>
      <p className={`mt-4 ${lightSection.muted}`}>{solution.body}</p>
      <Link to={siteConfig.ctaPath} className={ctaBtn}>
        Start a project →
      </Link>
      <EngagementBox
        label={solution.engagement.label}
        rows={solution.engagement.rows}
        dotClass={colors.dot}
      />
    </div>
  )
}

function RightColumn({
  solution,
  colors,
}: {
  solution: SolutionDetail
  colors: (typeof solutionAccent)[keyof typeof solutionAccent]
}) {
  if (solution.id === 'iso-advisory') {
    return (
      <div>
        <SectionEyebrow tone="mint">{solution.eyebrow}</SectionEyebrow>
        <h2 className={`mt-4 text-4xl ${lightSection.heading}`}>{solution.title}</h2>
        <p className={`mt-4 ${lightSection.muted}`}>{solution.body}</p>
        <Link to={siteConfig.ctaPath} className={ctaBtn}>
          Start a project →
        </Link>
        <EngagementBox
          label={solution.engagement.label}
          rows={solution.engagement.rows}
          dotClass={colors.dot}
        />
      </div>
    )
  }

  return (
    <div>
      <div className="space-y-3">
        {solution.capabilities?.map((cap) => (
          <CapabilityCard key={cap} label={cap} />
        ))}
      </div>
      {solution.id === 'it-audit' && <AuditFindingsWidget />}
      {solution.id === 'automation' && <WorkflowPreviewWidget />}
    </div>
  )
}
