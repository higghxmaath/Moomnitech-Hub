import { useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { PageTransition } from '@/components/layout/PageTransition'
import { cn } from '@/lib/utils/cn'

export function MainLayout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main
        id="main-content"
        className={cn('min-h-screen', !isHome && 'pt-[var(--navbar-height)]')}
        tabIndex={-1}
      >
        <PageTransition />
      </main>
      <Footer />
    </>
  )
}
