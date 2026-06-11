import { solutionsMethodology } from '@/data/solutions'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { lightSection } from '@/lib/theme/sectionTheme'

const sectionBase = `border-y border-gray-200 py-24 ${lightSection.bgMuted}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'

export function SolutionsMethodology() {
  const { ref, className } = useReveal()

  return (
    <section className={sectionBase}>
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`${containerBase} ${className}`}>
        <SectionEyebrow tone="teal">{solutionsMethodology.eyebrow}</SectionEyebrow>
        <h2 className={`mt-4 max-w-md text-3xl ${lightSection.heading}`}>
          {solutionsMethodology.title}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {solutionsMethodology.items.map((item) => (
            <div key={item.number}>
              <p className="text-6xl font-light text-gray-300">{item.number}</p>
              <h3 className={`mt-2 text-xl ${lightSection.heading}`}>{item.title}</h3>
              <p className={`mt-2 text-sm ${lightSection.muted}`}>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
