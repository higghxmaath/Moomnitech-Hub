import { aboutHero } from '@/data/about'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { lightSection } from '@/lib/theme/sectionTheme'

export function AboutPageHero() {
  const line1 = useReveal()
  const line2 = useReveal()
  const line3 = useReveal()
  const body = useReveal()

  return (
    <section className={`flex min-h-[65vh] flex-col justify-end px-6 pb-16 pt-32 lg:px-8 ${lightSection.bg}`}>
      <div className="mx-auto w-full max-w-6xl">
        <SectionEyebrow tone="teal">{aboutHero.eyebrow}</SectionEyebrow>
        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-3">
          <h1 className={`text-6xl font-semibold leading-[0.95] tracking-tight lg:col-span-2 lg:text-8xl ${lightSection.heading}`}>
            <span ref={line1.ref as React.RefObject<HTMLSpanElement>} className={`block ${line1.className}`}>
              {aboutHero.titleLines[0]}
            </span>
            <span ref={line2.ref as React.RefObject<HTMLSpanElement>} className={`block ${line2.className}`} style={{ transitionDelay: '100ms' }}>
              {aboutHero.titleLines[1]}
            </span>
            <span ref={line3.ref as React.RefObject<HTMLSpanElement>} className={`block ${line3.className}`} style={{ transitionDelay: '200ms' }}>
              {aboutHero.titleLines[2]}
            </span>
          </h1>
          <p
            ref={body.ref as React.RefObject<HTMLParagraphElement>}
            className={`max-w-sm leading-[1.8] lg:self-end ${lightSection.muted} ${body.className}`}
            style={{ transitionDelay: '300ms' }}
          >
            {aboutHero.body}
          </p>
        </div>
        <div className="mt-16 border-t border-gray-200" />
      </div>
    </section>
  )
}
