import { type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { solutionsPageCta } from '@/data/solutions'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { siteConfig } from '@/data/site'
import { defaultTransition } from '@/lib/animations/framerVariants'

export function SolutionConsultCta() {
  return (
    <section className="home-cta-section relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 hero-glow opacity-60" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-sky-vivid/15 blur-3xl" />
      <div className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.03]" />

      <Container className="relative">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={defaultTransition}
        >
          <span className="font-display text-overline mb-6 block font-semibold uppercase tracking-[0.25em] text-brand-sky-vivid">
            {solutionsPageCta.overline}
          </span>
          <h2 className="font-display text-heading-lg mb-6 font-bold text-white md:text-display-lg">
            {solutionsPageCta.title}
            <span className="block text-brand-sky-vivid">{solutionsPageCta.titleAccent}</span>
          </h2>
          <p className="text-body-lg mb-10 leading-relaxed text-gray-400">
            {solutionsPageCta.subtext}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to={solutionsPageCta.primaryPath}
              className="hero-cta-primary w-full sm:w-auto sm:min-w-[200px]"
              style={{ '--cta-accent': '#00bfff' } as CSSProperties}
            >
              <span>{solutionsPageCta.primaryLabel}</span>
              <svg
                className="hero-cta-primary__arrow h-4 w-4 shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <WhatsAppButton
              href={siteConfig.whatsapp}
              size="lg"
              className="w-full sm:w-auto sm:min-w-[200px]"
            >
              {solutionsPageCta.secondaryLabel}
            </WhatsAppButton>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
