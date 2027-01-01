import { projects, type Language } from '../config/site.config'

export const storageKey = 'ilseven-language'

export const pages = {
  home: '',
  services: 'services',
  packages: 'packages',
  portfolio: 'portfolio',
  about: 'about',
  contact: 'contact',
  credits: 'credits',
} as const

export type PageId = keyof typeof pages

export function languageOf(pathname: string): Language {
  return /^\/tr(\/|$)/.test(pathname) ? 'tr' : 'en'
}

export function localPath(language: Language, page: PageId, slug?: string) {
  const path = [language === 'tr' ? 'tr' : '', pages[page], slug].filter(Boolean).join('/')
  return `/${path}`
}

/** The same page in the other language. */
export function switchLanguage(pathname: string, language: Language) {
  const bare = pathname.replace(/^\/tr(?=\/|$)/, '') || '/'
  if (language === 'en') return bare
  return bare === '/' ? '/tr' : `/tr${bare}`
}

/** Every address the site has, without the language prefix. Used for prerendering and the sitemap. */
export const allPaths = [
  ...Object.values(pages).map((page) => `/${page}`),
  ...projects.filter((project) => project.caseStudy).map((project) => `/portfolio/${project.slug}`),
]
