import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { solutionDetails } from '@/data/solutions'
import { SolutionsPageHero } from '@/components/sections/Solutions/SolutionsPageHero'
import { SolutionDetailSection } from '@/components/sections/Solutions/SolutionDetailSection'
import { SolutionsMethodology } from '@/components/sections/Solutions/SolutionsMethodology'
import { CTABand } from '@/components/sections/CTABand/CTABand'

export function SolutionsPage() {
  return (
    <>
      <PageMeta {...pageSeo.solutions} path="/solutions" />
      <SolutionsPageHero />
      {solutionDetails.map((solution) => (
        <SolutionDetailSection key={solution.id} solution={solution} />
      ))}
      <SolutionsMethodology />
      <CTABand />
    </>
  )
}
