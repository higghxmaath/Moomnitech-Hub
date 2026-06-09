import { Link } from 'react-router-dom'
import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { Container } from '@/components/ui/Container'
import { SolutionConsultCta } from '@/components/sections/Solutions/SolutionConsultCta'
import { SolutionOutcomesSection } from '@/components/sections/Solutions/SolutionOutcomesSection'
import { SolutionProcessSection } from '@/components/sections/Solutions/SolutionProcessSection'
import { SolutionsPageHero } from '@/components/sections/Solutions/SolutionsPageHero'
import { solutions } from '@/data/solutions'

export function SolutionsPage() {
  return (
    <>
      <PageMeta {...pageSeo.solutions} path="/solutions" />
      <SolutionsPageHero />
      <section className="section-padding bg-white">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-8">
            {solutions.map((solution) => (
              <article
                key={solution.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50"
              >
                <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="h-48 w-full object-cover md:h-full md:min-h-[220px]"
                    loading="lazy"
                  />
                  <div className="p-8 lg:p-10">
                    <p
                      className="font-display text-overline mb-2 font-semibold uppercase tracking-[0.15em]"
                      style={{ color: solution.accent }}
                    >
                      {solution.shortLabel}
                    </p>
                    <h2 className="font-display text-heading-md mb-4 font-bold text-brand-black">
                      {solution.title}
                    </h2>
                    <p className="text-body-md mb-4 leading-relaxed text-gray-600">
                      {solution.description}
                    </p>
                    {'bullets' in solution && solution.bullets && (
                      <ol className="mb-6 list-decimal space-y-2 pl-5 text-body-md text-gray-600">
                        {solution.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ol>
                    )}
                    <Link
                      to={`/contact?intent=${solution.id}`}
                      className="font-display inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] transition-all hover:gap-3"
                      style={{ color: solution.accent }}
                    >
                      Start a Project
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <SolutionOutcomesSection />
      <SolutionProcessSection />
      <SolutionConsultCta />
    </>
  )
}
