import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BrandMark } from '@/components/layout/BrandMark'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { navLinks, siteConfig } from '@/data/site'
import { cn } from '@/lib/utils/cn'

function setNavbarHeight(height: number) {
  document.documentElement.style.setProperty('--navbar-height', `${height}px`)
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const barColor = isHome ? '#0c1929' : '#ffffff'

  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return

    const measure = () => setNavbarHeight(header.offsetHeight)

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    window.addEventListener('resize', measure, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useLayoutEffect(() => {
    const header = headerRef.current
    if (header) setNavbarHeight(header.offsetHeight)
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 py-4',
          isHome ? 'navbar-hero-light' : 'navbar-hero-blend',
        )}
      >
        <Container>
          <div className="flex items-center justify-between gap-4">
            <BrandMark
              variant={isHome ? 'light' : 'dark'}
              size="sm"
              onClick={closeMenu}
              className="shrink-0"
            />

            <nav
              className="font-display hidden items-center gap-0.5 lg:flex"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative px-3.5 py-2 text-[0.8125rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-200',
                      isActive
                        ? 'text-brand-sky-vivid'
                        : isHome
                          ? 'text-gray-600 hover:text-brand-navy'
                          : 'text-gray-300 hover:text-white',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-sky-vivid shadow-[0_0_8px_rgba(0,191,255,0.5)]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:block">
              <Button
                to={siteConfig.ctaPath}
                variant="glow"
                size="sm"
                className="text-xs uppercase tracking-[0.1em]"
              >
                {siteConfig.ctaLabel}
              </Button>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <Button
                to={siteConfig.ctaPath}
                variant="glow"
                size="sm"
                className="whitespace-nowrap px-3 text-[0.6875rem] uppercase tracking-[0.08em] sm:px-4 sm:text-xs"
                onClick={closeMenu}
              >
                {siteConfig.ctaLabel}
              </Button>

              <button
                type="button"
                className={cn(
                  'relative z-[60] flex h-10 w-10 items-center justify-center rounded-lg ring-1 ring-brand-sky-vivid/20 transition-colors hover:ring-brand-sky-vivid/40',
                  isHome ? 'bg-gray-100' : 'bg-brand-surface-light/80',
                )}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
              >
                <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
                <div className="flex w-5 flex-col gap-1.5">
                  <motion.span
                    animate={
                      isOpen
                        ? { rotate: 45, y: 8, backgroundColor: '#00bfff' }
                        : { rotate: 0, y: 0, backgroundColor: barColor }
                    }
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="block h-0.5 w-full rounded-full"
                  />
                  <motion.span
                    animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                    style={{ backgroundColor: isOpen ? undefined : barColor }}
                    className="block h-0.5 w-full rounded-full"
                  />
                  <motion.span
                    animate={
                      isOpen
                        ? { rotate: -45, y: -8, backgroundColor: '#00bfff' }
                        : { rotate: 0, y: 0, backgroundColor: barColor }
                    }
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="block h-0.5 w-full rounded-full"
                  />
                </div>
              </button>
            </div>
          </div>
        </Container>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 top-0 z-40 flex flex-col bg-gradient-to-b from-brand-navy via-blue-950 to-brand-black lg:hidden"
            style={{ perspective: 1000 }}
          >
            <div className="flex h-full flex-col px-6 pt-24 pb-8">
              <nav className="font-display flex flex-col gap-2" aria-label="Mobile navigation">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 24, rotateX: -8 }}
                    animate={{ opacity: 1, x: 0, rotateX: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{
                      delay: index * 0.06,
                      type: 'spring',
                      stiffness: 260,
                      damping: 22,
                    }}
                    style={{ transformOrigin: 'top center' }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        cn(
                          'block rounded-xl px-4 py-3.5 text-base font-semibold uppercase tracking-[0.08em] transition-all duration-200',
                          isActive
                            ? 'bg-brand-sky-vivid/15 text-brand-sky-vivid shadow-[inset_0_1px_0_rgba(0,191,255,0.2)] ring-1 ring-brand-sky-vivid/30'
                            : 'text-gray-300 hover:bg-brand-surface-light hover:text-white hover:shadow-md',
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-display text-overline mt-auto pt-8 text-center font-semibold uppercase tracking-[0.2em] text-brand-sky-vivid/70"
              >
                {siteConfig.tagline}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
