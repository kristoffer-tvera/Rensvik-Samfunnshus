/**
 * Shared SEO logic. Pure functions with no DOM access, so the build-time
 * prerenderer (entry-server.tsx) and the browser (usePageMeta) agree.
 */
import home from '../data/home.json'
import pricing from '../data/pricing.json'
import seo from '../data/seo.json'
import site from '../data/site.json'

export interface PageMeta {
  title: string
  description: string
  /** Absolute canonical URL, or undefined for pages that should not have one (404). */
  canonical?: string
  noindex: boolean
}

type RouteMeta = { title: string; description: string }

const routes: Record<string, RouteMeta> = seo.routes

/** Every path that gets prerendered to its own HTML file. */
export const routePaths = Object.keys(routes)

export function normalizePath(path: string): string {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '')
  return clean === '' ? '/' : clean
}

export function absoluteUrl(path: string): string {
  const normalized = normalizePath(path)
  return normalized === '/' ? `${site.url}/` : `${site.url}${normalized}`
}

export function getPageMeta(path: string): PageMeta {
  const normalized = normalizePath(path)
  const route = routes[normalized]
  if (!route) {
    return { ...seo.notFound, noindex: true }
  }
  return { ...route, canonical: absoluteUrl(normalized), noindex: false }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function priceRange(): string {
  const prices: number[] = []
  for (const room of pricing.rooms) {
    prices.push(room.weekday, room.weekend, room.singleWeekendDay)
  }
  for (const item of pricing.packages) {
    if ('price' in item && typeof item.price === 'number') prices.push(item.price)
  }
  const format = (value: number) => `kr ${value}`
  return `${format(Math.min(...prices))} - ${format(Math.max(...prices))}`
}

function venueSchema(): Record<string, unknown> {
  const { address } = site
  return {
    '@type': ['EventVenue', 'LocalBusiness'],
    '@id': `${site.url}/#venue`,
    name: site.name,
    description: site.description,
    url: `${site.url}/`,
    image: [seo.shareImage.src, home.hero.image],
    telephone: '+4740019279',
    priceRange: priceRange(),
    foundingDate: seo.venue.foundingDate,
    maximumAttendeeCapacity: seo.venue.capacity,
    hasMap: address.mapUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      postalCode: address.postcode,
      addressLocality: address.city,
      addressRegion: address.region,
      addressCountry: 'NO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: address.geo.latitude,
      longitude: address.geo.longitude,
    },
    amenityFeature: seo.venue.amenities.map((name) => ({
      '@type': 'LocationFeatureSpecification',
      name,
      value: true,
    })),
  }
}

/** Structured data (schema.org) for a page. Empty for 404. */
export function buildJsonLd(path: string): Record<string, unknown>[] {
  const normalized = normalizePath(path)
  if (!routes[normalized]) return []

  if (normalized === '/') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${site.url}/#website`,
            url: `${site.url}/`,
            name: site.name,
            inLanguage: 'nb',
          },
          venueSchema(),
        ],
      },
    ]
  }

  const label = site.nav.find((item) => item.path === normalized)?.label ?? normalized
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Hjem', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: label, item: absoluteUrl(normalized) },
      ],
    },
  ]
}

/** The block of tags injected into <head> at build time. */
export function buildHead(path: string): string {
  const meta = getPageMeta(path)
  const attr = escapeHtml
  const { shareImage } = seo
  const lines: string[] = [
    `<title>${attr(meta.title)}</title>`,
    `<meta name="description" content="${attr(meta.description)}" />`,
  ]

  if (meta.canonical) lines.push(`<link rel="canonical" href="${attr(meta.canonical)}" />`)
  if (meta.noindex) lines.push('<meta name="robots" content="noindex" />')

  lines.push(
    '<meta property="og:type" content="website" />',
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:site_name" content="${attr(site.name)}" />`,
    `<meta property="og:title" content="${attr(meta.title)}" />`,
    `<meta property="og:description" content="${attr(meta.description)}" />`,
  )
  if (meta.canonical) lines.push(`<meta property="og:url" content="${attr(meta.canonical)}" />`)
  lines.push(
    `<meta property="og:image" content="${attr(shareImage.src)}" />`,
    `<meta property="og:image:alt" content="${attr(shareImage.alt)}" />`,
    `<meta property="og:image:width" content="${shareImage.width}" />`,
    `<meta property="og:image:height" content="${shareImage.height}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${attr(meta.title)}" />`,
    `<meta name="twitter:description" content="${attr(meta.description)}" />`,
    `<meta name="twitter:image" content="${attr(shareImage.src)}" />`,
  )

  // The hero is the largest contentful element on the home page, so fetch it early.
  if (normalizePath(path) === '/') {
    lines.push(`<link rel="preload" as="image" href="${attr(home.hero.image)}" fetchpriority="high" />`)
  }

  for (const block of buildJsonLd(path)) {
    // "<" is escaped so the JSON can never close the script tag early.
    const json = JSON.stringify(block).replace(/</g, '\\u003c')
    lines.push(`<script type="application/ld+json">${json}</script>`)
  }

  return lines.join('\n    ')
}
