import { Helmet } from 'react-helmet-async'
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, SITE_KEYWORDS } from '@/constants'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
}

export function SEO({
  title = SITE_TITLE,
  description = SITE_DESCRIPTION,
  image = '/og-image.png',
  url = SITE_URL,
  type = 'website',
}: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={SITE_KEYWORDS.join(', ')} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <link rel="canonical" href={url} />

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: SITE_NAME,
          url: SITE_URL,
          image,
          jobTitle: 'Front-End Developer',
          email: 'pouyabakhshiinfo@gmail.com',
          sameAs: [
            'https://github.com/ipouya79',
            'https://www.linkedin.com/in/pouya-bakhshi-a19285223',
          ],
        })}
      </script>
    </Helmet>
  )
}
