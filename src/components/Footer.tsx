import { Link } from 'react-router'
import { site } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'
import type { PageId } from '../lib/routes'
import { ContactLinks, hasContact } from './ContactLinks'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

const links: PageId[] = ['services', 'packages', 'portfolio', 'about', 'contact', 'credits']

export function Footer() {
  const { copy, language, to } = useLanguage()
  const social = Object.entries(site.social).filter((entry): entry is [string, string] => Boolean(entry[1]))

  return (
    <footer className="bg-ink text-paper on-dark">
      <div className="wrap pt-20 pb-8 md:pt-28">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-12">
          <p className="heading md:col-span-2 lg:col-span-5">{site.tagline[language]}</p>
          <nav aria-label={copy.footer.label} className="lg:col-span-4">
            <ul className="grid grid-cols-2 justify-items-start gap-x-8">
              {links.map((page) => (
                <li key={page}>
                  <Link to={to(page)} className="flex min-h-11 items-center underline-offset-[6px] hover:underline">
                    {page === 'credits' ? copy.footer.credits : copy.nav[page]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid content-start gap-8 lg:col-span-3">
            {hasContact && <ContactLinks />}
            {social.length > 0 && (
              <ul className="flex flex-wrap gap-x-6 gap-y-3" aria-label={copy.footer.follow}>
                {social.map(([name, href]) => (
                  <li key={name}>
                    <a className="link" href={href} target="_blank" rel="noreferrer me">
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-line">{copy.contactPage.based}</p>
          </div>
        </div>

        <Logo className="mt-20 w-full md:mt-32" />

        <div className="mt-8 flex items-center justify-between gap-6 text-[0.9375rem]">
          <p className="text-line">
            © {__BUILD_YEAR__} {site.name}
          </p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  )
}
