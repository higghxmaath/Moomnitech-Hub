import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { aboutStory } from '@/data/about'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}

export function AboutStorySection() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <ScrollRevealItem>
              <div className="about-story-image solution-image relative mx-auto w-full max-w-lg lg:max-w-none">
                <div className="solution-image-orb solution-image-orb--1" aria-hidden />
                <div className="solution-image-orb solution-image-orb--2" aria-hidden />
                <div className="solution-image-frame relative overflow-hidden rounded-3xl">
                  <motion.img
                    src={aboutStory.image}
                    alt={aboutStory.imageAlt}
                    className="aspect-[4/3] h-full w-full object-cover"
                    animate={reducedMotion ? undefined : { scale: [1, 1.04, 1] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                    loading="lazy"
                  />
                  <div
                    className="solution-image-overlay pointer-events-none absolute inset-0"
                    aria-hidden
                  />
                </div>
              </div>
            </ScrollRevealItem>
          </ScrollReveal>

          <ScrollReveal>
            <ScrollRevealItem>
              <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-sky">
                Who We Are
              </span>
              <h2 className="font-display text-heading-lg mb-6 font-bold text-brand-black md:text-display-lg">
                {aboutStory.title}
              </h2>
              <div className="space-y-5">
                {aboutStory.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="text-body-lg leading-relaxed text-gray-600">
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollRevealItem>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  )
}
