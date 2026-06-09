import { Container } from '@/components/ui/Container'
import { solutionProcess, solutionProcessSection } from '@/data/solutions'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'

export function SolutionProcessSection() {
  return (
    <section className="home-section-dark relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 hero-glow opacity-25" />

      <Container className="relative">
        <ScrollReveal className="mb-12 text-center lg:mb-16">
          <ScrollRevealItem>
            <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-sky-vivid">
              {solutionProcessSection.overline}
            </span>
            <h2 className="font-display text-heading-lg mb-4 font-bold text-white md:text-display-lg">
              {solutionProcessSection.title}
            </h2>
            <p className="text-body-lg mx-auto max-w-2xl text-gray-400">
              {solutionProcessSection.subtext}
            </p>
          </ScrollRevealItem>
        </ScrollReveal>

        <ScrollReveal>
          <ol className="solution-process-timeline mx-auto grid max-w-5xl gap-8 md:grid-cols-4 md:gap-4">
            {solutionProcess.map((step, index) => (
              <ScrollRevealItem key={step.id}>
                <li className="solution-process-step relative flex flex-col md:items-center md:text-center">
                  {index < solutionProcess.length - 1 && (
                    <span
                      className="solution-process-rail pointer-events-none absolute top-5 left-[calc(2.5rem+0.5rem)] hidden h-px w-[calc(100%-2.5rem)] bg-brand-sky-vivid/25 md:left-[calc(50%+1.25rem)] md:block md:w-[calc(100%-2.5rem)]"
                      aria-hidden
                    />
                  )}
                  <span
                    className="font-display mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-sky-vivid/40 bg-brand-sky-vivid/10 text-xs font-bold text-brand-sky-vivid"
                    aria-hidden
                  >
                    {step.step}
                  </span>
                  <h3 className="font-display text-heading-sm mb-2 font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-body-sm leading-relaxed text-gray-400">{step.description}</p>
                </li>
              </ScrollRevealItem>
            ))}
          </ol>
        </ScrollReveal>
      </Container>
    </section>
  )
}
