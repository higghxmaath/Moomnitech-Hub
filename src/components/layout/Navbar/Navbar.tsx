import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandMark } from '@/components/layout/BrandMark/BrandMark'
import { navLinks, siteConfig } from '@/data/site'
import { btnPrimarySm } from '@/lib/theme/buttons'
import { cn } from '@/lib/utils/cn'

const navBase = 'fixed top-0 z-50 w-full h-16 transition-colors duration-200'
const navBlur = 'bg-white/90 backdrop-blur-md'
const navBorder = 'border-b border-gray-100'
const linkBase =
  'text-sm font-medium text-brand-ink/60 transition-colors duration-150 hover:text-brand-ink'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const resolveHref = (path: string) => {
    if (path.startsWith('/#') && location.pathname !== '/') {
      return path
    }
    if (path.startsWith('/#')) {
      return path.replace('/', '')
    }
    return path
  }

  return (
    <>
      <header className={cn(navBase, navBlur, scrolled ? navBorder : 'border-b border-transparent')}>
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6 lg:px-8">
          <Link to="/" aria-label="Mo-Omnitech Hub home">
            <BrandMark variant="light" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link key={link.path} to={resolveHref(link.path)} className={linkBase}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link to={siteConfig.ctaPath} className={btnPrimarySm}>
              {siteConfig.ctaLabel} ↗
            </Link>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span
              className={cn(
                'block h-0.5 w-5 bg-brand-ink transition-transform duration-200',
                menuOpen && 'translate-y-[7px] rotate-45',
              )}
            />
            <span
              className={cn(
                'block h-0.5 w-5 bg-brand-ink transition-transform duration-200',
                menuOpen && '-translate-y-[7px] -rotate-45',
              )}
            />
          </button>
        </div>
      </header>

      <div
        className={cn(
          'fixed inset-0 z-40 bg-white transition-transform duration-300 md:hidden',
          menuOpen ? 'translate-x-0' : 'translate-x-full',
        )}
        aria-hidden={!menuOpen}
      >
        <nav className="flex h-full flex-col justify-center gap-8 px-8" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={resolveHref(link.path)}
              className="font-sans text-3xl font-semibold tracking-tight text-brand-ink"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to={siteConfig.ctaPath}
            className={cn(btnPrimarySm, 'mt-4 inline-flex w-fit')}
            onClick={() => setMenuOpen(false)}
          >
            {siteConfig.ctaLabel} ↗
          </Link>
        </nav>
      </div>
    </>
  )
}
