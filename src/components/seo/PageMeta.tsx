import { Helmet } from 'react-helmet-async'
import { siteConfig, socialLinks } from '@/data/site'

type PageMetaProps = {
  title: string
  description: string
  path?: string
}

const linkedIn = socialLinks.find((l) => l.icon === 'linkedin')

export function PageMeta({ title, description, path = '/' }: PageMetaProps) {
  const url = `${siteConfig.website}${path === '/' ? '' : path}`
  const ogImage = `${siteConfig.website}/favicon.png`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {path === '/' && linkedIn && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: siteConfig.name,
            url: siteConfig.website,
            email: siteConfig.email,
            telephone: siteConfig.phoneDisplay,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Lagos',
              addressCountry: 'NG',
            },
            sameAs: socialLinks
              .filter((l) => l.icon !== 'whatsapp')
              .map((l) => l.href),
          })}
        </script>
      )}
    </Helmet>
  )
}
