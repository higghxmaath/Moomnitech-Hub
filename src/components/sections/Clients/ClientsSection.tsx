import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { clients } from '@/data/clients'
import { ClientCard, ClientLogoChip } from '@/components/sections/Clients/ClientCard'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'
import { defaultTransition } from '@/lib/animations/framerVariants'
import { cn } from '@/lib/utils/cn'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}

export function ClientsSection() {
  const reducedMotion = usePrefersReducedMotion()
  const doubled = [...clients, ...clients]

  return (
    <section className="relative overflow-hidden bg-gray-50 py-20 lg:py-28">
      <Container>
        <ScrollReveal className="mb-12 text-center lg:mb-14">
          <ScrollRevealItem>
            <span className="font-display text-overline mb-4 block font-semibold uppercase tracking-[0.2em] text-brand-sky">
              Trusted By
            </span>
            <h2 className="font-display text-heading-lg mb-4 font-bold text-brand-black md:text-display-lg">
              Our Clients
            </h2>
            <p className="text-body-lg mx-auto max-w-2xl text-gray-600">
              Organizations that partner with us to build digital systems that drive real impact.
            </p>
          </ScrollRevealItem>
        </ScrollReveal>
      </Container>

      <div className={cn('home-marquee relative', reducedMotion && 'overflow-visible')}>
        {!reducedMotion && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-gray-50 to-transparent sm:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-gray-50 to-transparent sm:w-24" />
          </>
        )}

        {reducedMotion ? (
          <div className="flex flex-wrap justify-center gap-6 px-4">
            {clients.map((client) => (
              <ClientCard key={client.id} {...client} />
            ))}
          </div>
        ) : (
          <motion.div
            className="home-marquee-track flex gap-6 px-4"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          >
            {doubled.map((client, i) => (
              <ClientCard key={`${client.id}-${i}`} {...client} />
            ))}
          </motion.div>
        )}
      </div>

      <Container className="mt-10">
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={defaultTransition}
        >
          {clients.map((client) => (
            <ClientLogoChip key={client.id} {...client} />
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
