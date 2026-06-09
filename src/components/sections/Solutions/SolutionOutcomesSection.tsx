import { Container } from '@/components/ui/Container'
import { solutionOutcomes, solutionOutcomesSection } from '@/data/solutions'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'

export function SolutionOutcomesSection() {
  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <Container>
        <ScrollReveal className="mb-12 text-center lg:mb-14">
          <ScrollRevealItem>
            <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-sky">
              {solutionOutcomesSection.overline}
            </span>
            <h2 className="font-display text-heading-lg mb-4 font-bold text-brand-black md:text-display-lg">
              {solutionOutcomesSection.title}
            </h2>
            <p className="text-body-lg mx-auto max-w-2xl text-gray-600">
              {solutionOutcomesSection.subtext}
            </p>
          </ScrollRevealItem>
        </ScrollReveal>

        <ScrollReveal className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
          {solutionOutcomes.map((outcome, index) => (
            <ScrollRevealItem key={outcome.id}>
              <article className="flex h-full gap-4 rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-brand-sky/30 hover:shadow-[0_12px_40px_rgba(0,191,255,0.08)]">
                <span
                  className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-sky/10 text-sm font-bold text-brand-sky"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-heading-sm mb-2 font-bold text-brand-black">
                    {outcome.title}
                  </h3>
                  <p className="text-body-sm leading-relaxed text-gray-600">{outcome.description}</p>
                </div>
              </article>
            </ScrollRevealItem>
          ))}
        </ScrollReveal>
      </Container>
    </section>
  )
}
