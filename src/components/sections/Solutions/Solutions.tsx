import { Link } from 'react-router-dom'
import { solutionsHomeSection } from '@/data/home'
import { homeSolutions } from '@/data/solutions'
import { siteConfig } from '@/data/site'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils/cn'
import { accent, headingLg, lightSection, solutionAccent } from '@/lib/theme/sectionTheme'

const sectionBase = `py-24 lg:py-32 ${lightSection.bgMuted}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'
const cardBase = `rounded-3xl border p-8 ${lightSection.whiteCard}`
const tagBase =
  'inline-flex items-center gap-2 rounded-full border border-gray-200 bg-brand-page-muted px-4 py-2 text-sm text-brand-ink-muted'

export function Solutions() {
  const { ref, className } = useReveal()

  return (
    <section id="solutions" className={sectionBase}>
      <div className={containerBase}>
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          <SectionEyebrow tone="sky">{solutionsHomeSection.eyebrow}</SectionEyebrow>
          <h2 className={`mt-4 ${headingLg} ${lightSection.heading}`}>
            {solutionsHomeSection.title}
          </h2>
          <p className={`mt-4 max-w-xl ${lightSection.muted}`}>{solutionsHomeSection.subtext}</p>
        </div>

        <div className="mt-16 space-y-6">
          {homeSolutions.map((solution) => {
            const colors = solutionAccent[solution.id]
            return (
              <div
                key={solution.id}
                className={cn(cardBase, 'grid grid-cols-1 items-center gap-8 lg:grid-cols-2')}
              >
                {solution.reverse ? (
                  <>
                    <div className="flex flex-col gap-3">
                      {solution.tags.map((tag, i) => (
                        <span
                          key={tag}
                          className={cn(tagBase, i === 0 && colors.pill)}
                        >
                          <span className={cn('h-1.5 w-1.5 rounded-full', colors.dot)} />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <SolutionContent solution={solution} colors={colors} />
                  </>
                ) : (
                  <>
                    <SolutionContent solution={solution} colors={colors} />
                    <div className="flex flex-col gap-3">
                      {solution.tags.map((tag, i) => (
                        <span
                          key={tag}
                          className={cn(tagBase, i === 0 && colors.pill)}
                        >
                          <span className={cn('h-1.5 w-1.5 rounded-full', colors.dot)} />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function SolutionContent({
  solution,
  colors,
}: {
  solution: (typeof homeSolutions)[number]
  colors: (typeof solutionAccent)[keyof typeof solutionAccent]
}) {
  return (
    <div>
      <p className={`text-xs font-semibold tracking-widest ${colors.text}`}>{solution.eyebrow}</p>
      <h3 className={`mt-2 text-2xl ${lightSection.heading}`}>{solution.title}</h3>
      <p className={`mt-3 text-sm ${lightSection.muted}`}>{solution.description}</p>
      <Link to={siteConfig.ctaPath} className={`mt-4 inline-block text-sm ${accent.link}`}>
        Start a project →
      </Link>
    </div>
  )
}
