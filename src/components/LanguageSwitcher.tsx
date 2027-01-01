import { Link, useLocation } from 'react-router'
import type { Language } from '../config/site.config'
import { rememberLanguage, useLanguage } from '../i18n/useLanguage'
import { switchLanguage } from '../lib/routes'

const languages: { id: Language; short: string; name: string }[] = [
  { id: 'en', short: 'EN', name: 'English' },
  { id: 'tr', short: 'TR', name: 'Türkçe' },
]

export function LanguageSwitcher({ onSwitch }: { onSwitch?: () => void }) {
  const { language, copy } = useLanguage()
  const { pathname, search } = useLocation()
  return (
    <ul className="flex" aria-label={copy.nav.language}>
      {languages.map((item) => (
        <li key={item.id}>
          <Link
            to={switchLanguage(pathname, item.id) + search}
            state={{ keepScroll: true }}
            hrefLang={item.id}
            lang={item.id}
            aria-label={`${item.short}, ${item.name}`}
            aria-current={item.id === language ? 'true' : undefined}
            onClick={() => {
              rememberLanguage(item.id)
              onSwitch?.()
            }}
            className={`flex min-h-11 min-w-10 items-center justify-center ${
              item.id === language ? 'font-semibold underline decoration-2 underline-offset-[6px]' : 'opacity-75 hover:opacity-100'
            }`}
          >
            {item.short}
          </Link>
        </li>
      ))}
    </ul>
  )
}
