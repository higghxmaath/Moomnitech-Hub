import { type CSSProperties } from 'react'
import { Container } from '@/components/ui/Container'
import { aboutCoreValues, aboutCoreValuesSection } from '@/data/about'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'

export function AboutCoreValuesSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <ScrollReveal className="mb-12 text-center lg:mb-14">
          <ScrollRevealItem>
            <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-sky">
              {aboutCoreValuesSection.overline}
            </span>
            <h2 className="font-display text-heading-lg mb-4 font-bold text-brand-black md:text-display-lg">
              {aboutCoreValuesSection.title}
            </h2>
            <p className="text-body-lg mx-auto max-w-2xl text-gray-600">
              {aboutCoreValuesSection.subtext}
            </p>
          </ScrollRevealItem>
        </ScrollReveal>

        <ScrollReveal className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
          {aboutCoreValues.map((value, index) => (
            <ScrollRevealItem key={value.id}>
              <article
                className="about-value-card flex h-full flex-col rounded-2xl border border-gray-200 bg-gray-50 p-6 transition-all duration-300 hover:-translate-y-1 lg:p-8"
                style={{ '--value-accent': value.accent } as CSSProperties}
              >
                <span
                  className="font-display mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold"
                  style={{
                    color: value.accent,
                    backgroundColor: `color-mix(in srgb, ${value.accent} 12%, transparent)`,
                  }}
                  aria-hidden
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-heading-sm mb-3 font-bold text-brand-black">
                  {value.title}
                </h3>
                <p className="text-body-sm leading-relaxed text-gray-600">{value.description}</p>
              </article>
            </ScrollRevealItem>
          ))}
        </ScrollReveal>
      </Container>
    </section>
  )
}
