import { useLocation } from 'react-router'
import type { Language } from '../config/site.config'
import { languageOf, localPath, storageKey, type PageId } from '../lib/routes'
import { en } from './en'
import { tr } from './tr'

export const copies = { en, tr }

/** The language comes from the address: /… is English, /tr/… is Turkish. */
export function useLanguage() {
  const { pathname } = useLocation()
  const language = languageOf(pathname)
  return {
    language,
    copy: copies[language],
    /** Address of a page in the current language. */
    to: (page: PageId, slug?: string) => localPath(language, page, slug),
  }
}

export function rememberLanguage(language: Language) {
  try {
    localStorage.setItem(storageKey, language)
  } catch {
    // Private browsing can block storage. The switcher still works for this visit.
  }
}
