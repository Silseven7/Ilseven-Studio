import { packages, projects, site, type Language } from '../config/site.config'
import { copies } from '../i18n/useLanguage'
import { languageOf, pages, switchLanguage, type PageId } from './routes'
import { text } from './text'

export interface HeadTag {
  tag: 'meta' | 'link' | 'script'
  attributes: Record<string, string>
  content?: string
}

export interface Head {
  language: Language
  title: string
  tags: HeadTag[]
}

/** Title, description, Open Graph, canonical and structured data for an address. */
export function getHead(pathname: string, origin: string): Head {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const language = languageOf(path)
  const copy = copies[language]
  const bare = switchLanguage(path, 'en')
  const slug = bare.match(/^\/portfolio\/(.+)$/)?.[1]
  const project = slug ? projects.find((item) => item.slug === slug && item.caseStudy) : undefined
  const page = (Object.keys(pages) as PageId[]).find((id) => `/${pages[id]}` === bare)

  const { title, description } = project
    ? {
        title: `${text(project.title, language)} (${copy.kind[project.kind]}) | ${site.name}`,
        description: project.summary[language],
      }
    : copy.seo[page ?? 'notFound']
  const found = Boolean(project ?? page)

  const image = `${origin}/og-${language}.jpg`
  const tags: HeadTag[] = [
    meta('name', 'description', description),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${site.name}. ${site.tagline[language]}`),
    meta('property', 'og:locale', language === 'tr' ? 'tr_TR' : 'en_GB'),
    meta('property', 'og:locale:alternate', language === 'tr' ? 'en_GB' : 'tr_TR'),
    meta('name', 'twitter:card', 'summary_large_image'),
  ]

  if (!found) {
    tags.push(meta('name', 'robots', 'noindex'))
    return { language, title, tags }
  }

  tags.push(
    meta('property', 'og:url', origin + path),
    link('canonical', origin + path),
    link('alternate', origin + switchLanguage(path, 'en'), 'en'),
    link('alternate', origin + switchLanguage(path, 'tr'), 'tr'),
    link('alternate', origin + switchLanguage(path, 'en'), 'x-default'),
  )

  if (page === 'home') {
    tags.push({
      tag: 'script',
      attributes: { type: 'application/ld+json' },
      content: JSON.stringify(businessData(language, origin)).replace(/</g, '\\u003c'),
    })
  }
  return { language, title, tags }
}

function businessData(language: Language, origin: string) {
  const { email, phone } = site.contact
  const profiles = Object.values(site.social).filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    slogan: site.tagline[language],
    description: copies[language].seo.home.description,
    url: `${origin}/`,
    image: `${origin}/og-${language}.jpg`,
    logo: `${origin}/icon-512.png`,
    founder: { '@type': 'Person', name: site.founder },
    address: { '@type': 'PostalAddress', addressCountry: 'CY' },
    availableLanguage: ['en', 'tr'],
    ...(email && { email }),
    ...(phone && { telephone: phone }),
    ...(profiles.length > 0 && { sameAs: profiles }),
    makesOffer: packages.map((item) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: item.name[language], description: item.summary[language] },
      priceSpecification: {
        '@type': item.monthly ? 'UnitPriceSpecification' : 'PriceSpecification',
        minPrice: item.price,
        priceCurrency: 'EUR',
        ...(item.monthly && { unitCode: 'MON' }),
      },
    })),
  }
}

function meta(key: 'name' | 'property', name: string, content: string): HeadTag {
  return { tag: 'meta', attributes: { [key]: name, content } }
}

function link(rel: string, href: string, hreflang?: string): HeadTag {
  return { tag: 'link', attributes: { rel, href, ...(hreflang && { hreflang }) } }
}
