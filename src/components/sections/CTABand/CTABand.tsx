import { Link } from 'react-router-dom'
import { ctaBandContent } from '@/data/home'
import { siteConfig } from '@/data/site'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { btnOutlineLight, btnWhite } from '@/lib/theme/buttons'
import { headingLg, lightSection } from '@/lib/theme/sectionTheme'

type CTABandProps = {
  eyebrow?: string
  headline?: string
  subCopy?: string
  primaryCTA?: { label: string; href: string }
  secondaryCTA?: { label: string; href: string }
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function CtaLink({
  href,
  className,
  children,
}: {
  href: string
  className: string
  children: React.ReactNode
}) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  )
}

export function CTABand({
  eyebrow = ctaBandContent.eyebrow,
  headline = ctaBandContent.headline,
  subCopy = ctaBandContent.subCopy,
  primaryCTA = { label: ctaBandContent.primaryCta, href: siteConfig.ctaPath },
  secondaryCTA = { label: ctaBandContent.secondaryCta, href: siteConfig.whatsapp },
}: CTABandProps) {
  const { ref, className } = useReveal()

  return (
    <section className={`py-24 lg:py-32 ${lightSection.bg}`}>
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`relative overflow-hidden rounded-3xl bg-brand-navy-dark px-8 py-20 text-center lg:px-16 lg:py-24 ${className}`}
        >
          <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full bg-brand-teal/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-brand-teal/5 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <SectionEyebrow tone="coral">{eyebrow}</SectionEyebrow>
            <h2 className={`mt-4 ${headingLg} lg:text-6xl text-white`}>{headline}</h2>
            <p className="mx-auto mt-6 max-w-xl text-brand-cream/60">{subCopy}</p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <CtaLink href={primaryCTA.href} className={btnWhite}>
                {primaryCTA.label} →
              </CtaLink>
              <CtaLink href={secondaryCTA.href} className={`${btnOutlineLight} inline-flex items-center gap-2`}>
                <WhatsAppIcon />
                {secondaryCTA.label}
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
