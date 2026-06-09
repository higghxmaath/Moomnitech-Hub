import { type CSSProperties } from 'react'
import { Container } from '@/components/ui/Container'
import { aboutMission, aboutVision } from '@/data/about'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'

export function AboutMissionVisionSection() {
  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <Container>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:gap-8">
          <ScrollReveal>
            <ScrollRevealItem>
              <article
                className="about-mission-card group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand-sky/35 hover:shadow-[0_12px_40px_rgba(0,191,255,0.1)] lg:p-10"
                style={{ '--card-accent': '#00bfff' } as CSSProperties}
              >
                <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-sky">
                  Purpose
                </span>
                <h2 className="font-display text-heading-md mb-4 font-bold text-brand-black md:text-heading-lg">
                  {aboutMission.title}
                </h2>
                <p className="text-body-lg leading-relaxed text-gray-600">{aboutMission.text}</p>
              </article>
            </ScrollRevealItem>
          </ScrollReveal>

          <ScrollReveal>
            <ScrollRevealItem>
              <article
                className="about-mission-card group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/25 hover:shadow-[0_12px_40px_rgba(12,25,41,0.08)] lg:p-10"
                style={{ '--card-accent': '#0c1929' } as CSSProperties}
              >
                <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-navy/70">
                  Direction
                </span>
                <h2 className="font-display text-heading-md mb-4 font-bold text-brand-black md:text-heading-lg">
                  {aboutVision.title}
                </h2>
                <p className="text-body-lg leading-relaxed text-gray-600">{aboutVision.text}</p>
              </article>
            </ScrollRevealItem>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  )
}
