import { Link } from 'react-router-dom'
import { whatWeDoSection } from '@/data/home'
import { products } from '@/data/products'
import { servicePillars } from '@/data/services'
import { siteConfig } from '@/data/site'
import { DeviceMockup } from '@/components/ui/DeviceMockup'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { headingLg, lightSection, pillarAccent } from '@/lib/theme/sectionTheme'

const sectionBase = `py-24 lg:py-32 ${lightSection.bgMuted}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'
const cardBase = 'rounded-3xl border p-6 lg:p-8'

const pillarStyles = {
  cyan: pillarAccent.sky,
  green: pillarAccent.mint,
  amber: pillarAccent.amber,
} as const

function InnovateIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" aria-hidden>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <line x1="12" y1="18" x2="12" y2="18" strokeLinecap="round" />
    </svg>
  )
}

function GovernIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function AutomateIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" aria-hidden>
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  )
}

const certifyr = products.find((p) => p.id === 'certifyr')!

export function WhatWeDo() {
  const { ref, className } = useReveal()
  const innovate = servicePillars[0]
  const govern = servicePillars[1]
  const automate = servicePillars[2]
  const sky = pillarStyles.cyan
  const mint = pillarStyles.green
  const amber = pillarStyles.amber

  return (
    <section id="what-we-do" className={sectionBase}>
      <div className={containerBase}>
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          <SectionEyebrow tone="sky">{whatWeDoSection.eyebrow}</SectionEyebrow>
          <h2 className={`mt-4 ${headingLg} ${lightSection.heading}`}>
            {whatWeDoSection.title}
          </h2>
          <p className={`mt-4 max-w-xl ${lightSection.muted}`}>{whatWeDoSection.subtext}</p>
        </div>

        <div className="mt-16 space-y-6">
          <div className={`${cardBase} ${lightSection.sandCard} lg:flex lg:items-center lg:gap-12`}>
            <div className="flex-1">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg p-1.5 ${sky.iconBg}`}>
                <InnovateIcon />
              </div>
              <p className={`mt-4 text-xs font-semibold tracking-widest ${sky.text}`}>
                {innovate.number}, {innovate.eyebrow}
              </p>
              <h3 className={`mt-2 text-xl ${lightSection.heading}`}>{innovate.title}</h3>
              <p className={`mt-2 text-sm ${lightSection.muted}`}>{innovate.description}</p>
              <Link to={siteConfig.ctaPath} className={`mt-4 inline-block text-sm ${sky.link}`}>
                {innovate.linkLabel} →
              </Link>
            </div>
            <div className="mt-6 flex-1 overflow-hidden lg:mt-0">
              <DeviceMockup
                desktopSrc={certifyr.screenshots.desktop}
                mobileSrc={certifyr.screenshots.mobile}
                alt="Certifyr"
                size="compact"
              />
            </div>
          </div>

          <div className={`${cardBase} bg-brand-navy-dark text-white`}>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg p-1.5 ${mint.iconBg}`}>
              <GovernIcon />
            </div>
            <p className={`mt-4 text-xs font-semibold tracking-widest ${mint.text}`}>
              {govern.number}, {govern.eyebrow}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">{govern.title}</h3>
            <p className="mt-2 text-sm text-brand-cream/60">{govern.description}</p>
            <Link to={siteConfig.ctaPath} className={`mt-4 inline-block text-sm ${mint.link}`}>
              {govern.linkLabel} →
            </Link>
            {govern.progressStats && (
              <div className="mt-6 space-y-3">
                {govern.progressStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="mb-1 flex justify-between text-xs text-brand-cream/60">
                      <span>{stat.label}</span>
                      <span>{stat.percent}%</span>
                    </div>
                    <div className="h-1 rounded-full bg-brand-muted">
                      <div
                        className={`h-1 rounded-full ${mint.progress}`}
                        style={{ width: `${stat.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={`${cardBase} ${lightSection.peachCard}`}>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg p-1.5 ${amber.iconBg}`}>
              <AutomateIcon />
            </div>
            <p className={`mt-4 text-xs font-semibold tracking-widest ${amber.text}`}>
              {automate.number}, {automate.eyebrow}
            </p>
            <h3 className={`mt-2 text-xl ${lightSection.heading}`}>{automate.title}</h3>
            <p className={`mt-2 text-sm ${lightSection.muted}`}>{automate.description}</p>
            <Link to={siteConfig.ctaPath} className={`mt-4 inline-block text-sm ${amber.link}`}>
              {automate.linkLabel} →
            </Link>
            {automate.tags && (
              <div className="mt-6 flex flex-wrap gap-2">
                {automate.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-brand-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
