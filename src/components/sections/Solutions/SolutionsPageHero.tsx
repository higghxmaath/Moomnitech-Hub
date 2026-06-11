import { Link } from 'react-router-dom'
import { solutionsHero } from '@/data/solutions'
import { siteConfig } from '@/data/site'
import { Badge } from '@/components/ui/Badge/Badge'
import { SolutionHeroHub } from '@/components/ui/SolutionHeroHub'
import { useReveal } from '@/hooks/useReveal'
import { btnPrimary, btnSecondary } from '@/lib/theme/buttons'
import { lightSection } from '@/lib/theme/sectionTheme'

function SparkleIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
    </svg>
  )
}

export function SolutionsPageHero() {
  const { ref: leftRef, className: leftReveal } = useReveal()
  const { ref: rightRef, className: rightReveal } = useReveal({ delay: 100 })

  return (
    <section className="hero-section relative overflow-hidden pt-16">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-fade-left pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-fade-right pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 pb-10 pt-8 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-12 lg:pt-10">
        <div ref={leftRef as React.RefObject<HTMLDivElement>} className={leftReveal}>
          <Badge variant="warm">
            <SparkleIcon />
            {solutionsHero.badge}
          </Badge>

          <h1
            className={`mt-5 max-w-xl text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.75rem] xl:text-5xl ${lightSection.heading}`}
          >
            {solutionsHero.title}
          </h1>

          <p className={`mt-4 max-w-md text-sm leading-relaxed lg:text-[15px] ${lightSection.muted}`}>
            {solutionsHero.subtext}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={siteConfig.ctaPath} className={btnPrimary}>
              {solutionsHero.primaryCta} →
            </Link>
            <a href="#it-audit" className={btnSecondary}>
              {solutionsHero.secondaryCta}
            </a>
          </div>
        </div>

        <div
          ref={rightRef as React.RefObject<HTMLDivElement>}
          className={`relative flex items-center justify-center lg:justify-end ${rightReveal}`}
        >
          <div className="hero-mockup-fade absolute -right-6 bottom-0 top-4 w-[110%] rounded-3xl lg:-right-10" aria-hidden />
          <div className="relative w-full max-w-md translate-y-6 lg:translate-y-10">
            <SolutionHeroHub />
          </div>
        </div>
      </div>
    </section>
  )
}
