import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { whyMoOmnitech } from '@/data/why'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'
import { defaultTransition, staggerContainer } from '@/lib/animations/framerVariants'
import { WhyBrandLogo } from './WhyBrandLogo'

export function WhyMoOmnitechSection() {
  return (
    <section className="home-section-dark relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(0,191,255,0.08)_0%,_transparent_55%)]" />

      <Container className="relative">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <div className="hidden h-[300px] lg:block">
              <WhyBrandLogo />
            </div>

            <ScrollReveal>
              <ScrollRevealItem>
                <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-sky-vivid">
                  {whyMoOmnitech.overline}
                </span>
                <h2 className="font-display text-heading-lg mb-6 font-bold text-white md:text-display-lg">
                  {whyMoOmnitech.title}
                </h2>
                <p className="text-body-lg mb-8 leading-relaxed text-gray-400">
                  {whyMoOmnitech.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {whyMoOmnitech.values.map((value) => (
                    <span
                      key={value}
                      className="font-display rounded-full border border-brand-sky-vivid/30 bg-brand-sky-vivid/10 px-4 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-brand-sky-vivid"
                    >
                      {value}
                    </span>
                  ))}
                </div>
              </ScrollRevealItem>
            </ScrollReveal>
          </div>

          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            transition={defaultTransition}
          >
            {whyMoOmnitech.highlights.map((item, index) => (
              <motion.div
                key={item.id}
                variants={{
                  hidden: { opacity: 0, x: 24 },
                  visible: { opacity: 1, x: 0, transition: defaultTransition },
                }}
                className="home-highlight-card rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand-sky-vivid/25"
              >
                <span className="font-display text-[0.625rem] font-semibold text-brand-sky-vivid/60">
                  0{index + 1}
                </span>
                <h3 className="font-display text-heading-sm mt-1 mb-2 font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-body-sm leading-relaxed text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
