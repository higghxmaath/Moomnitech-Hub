import { Link } from 'react-router-dom'
import { heroContent } from '@/data/home'
import { siteConfig } from '@/data/site'
import { Badge } from '@/components/ui/Badge/Badge'
import { ComplianceWidget } from '@/components/ui/ComplianceWidget/ComplianceWidget'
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

export function Hero() {
  const { ref: leftRef, className: leftReveal } = useReveal()
  const { ref: rightRef, className: rightReveal } = useReveal({ delay: 100 })

  return (
    <section className="hero-section relative overflow-hidden pt-16">
      {/* Subtle grid */}
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />

      {/* Warm fade behind copy */}
      <div className="hero-fade-left pointer-events-none absolute inset-0" aria-hidden />

      {/* Fade box behind mockup */}
      <div className="hero-fade-right pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 pb-10 pt-8 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-12 lg:pt-10">
        <div ref={leftRef as React.RefObject<HTMLDivElement>} className={leftReveal}>
          <Badge variant="warm">
            <SparkleIcon />
            {heroContent.badge}
          </Badge>

          <h1
            className={`mt-5 max-w-xl text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.75rem] xl:text-5xl ${lightSection.heading}`}
          >
            Governance &amp; finance software for organizations that can&apos;t afford to{' '}
            <span className="relative whitespace-nowrap">
              guess
              <span
                className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-brand-amber-warm"
                aria-hidden
              />
            </span>
            <span className="text-brand-ink">.</span>
          </h1>

          <p className={`mt-4 max-w-md text-sm leading-relaxed lg:text-[15px] ${lightSection.muted}`}>
            {heroContent.body}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={siteConfig.ctaPath} className={btnPrimary}>
              {heroContent.primaryCta} →
            </Link>
            <a href="#products" className={btnSecondary}>
              {heroContent.secondaryCta}
            </a>
          </div>
        </div>

        <div
          ref={rightRef as React.RefObject<HTMLDivElement>}
          className={`relative flex items-end justify-center lg:justify-end ${rightReveal}`}
        >
          <div className="hero-mockup-fade absolute -right-6 bottom-0 top-4 w-[110%] rounded-3xl lg:-right-10" aria-hidden />
          <div className="relative w-full max-w-[22rem] translate-y-6 sm:max-w-md lg:translate-y-10">
            <ComplianceWidget variant="hero" />
          </div>
        </div>
      </div>
    </section>
  )
}
