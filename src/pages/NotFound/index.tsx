import { Link } from 'react-router-dom'
import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { lightSection } from '@/lib/theme/sectionTheme'

export function NotFoundPage() {
  return (
    <>
      <PageMeta {...pageSeo.notFound} />
      <section className={`flex min-h-[60vh] flex-col items-center justify-center px-6 pt-32 text-center ${lightSection.bg}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-teal">404</p>
        <h1 className={`mt-4 text-4xl ${lightSection.heading}`}>Page Not Found</h1>
        <p className={`mt-4 ${lightSection.muted}`}>The page you are looking for does not exist or has been moved.</p>
        <Link
          to="/"
          className="mt-8 text-sm text-brand-teal transition-colors hover:text-brand-ink"
        >
          ← Back to Home
        </Link>
      </section>
    </>
  )
}
