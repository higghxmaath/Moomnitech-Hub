import { Link } from 'react-router-dom'
import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { Container } from '@/components/ui/Container'

export function NotFoundPage() {
  return (
    <>
      <PageMeta {...pageSeo.notFound} />
      <section className="home-section-dark page-hero-padding flex min-h-[50vh] items-center">
      <Container className="text-center">
        <p className="font-display text-overline mb-4 font-semibold uppercase tracking-[0.2em] text-brand-sky-vivid">
          404
        </p>
        <h1 className="font-display text-heading-lg mb-4 font-bold text-white md:text-display-lg">
          Page Not Found
        </h1>
        <p className="text-body-lg mb-8 text-gray-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="font-display inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] text-brand-sky-vivid transition-all hover:gap-3"
        >
          Back to Home
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </Container>
    </section>
    </>
  )
}
