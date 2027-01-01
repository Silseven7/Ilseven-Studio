import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { site } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'
import type { PageId } from '../lib/routes'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

type MenuPage = Exclude<PageId, 'credits'>
const menu: MenuPage[] = ['services', 'packages', 'portfolio', 'about']

export function Header() {
  const { copy, to } = useLanguage()
  const { pathname } = useLocation()
  const isHome = pathname === to('home')
  const [pastHero, setPastHero] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  // On the home page the bar sits on the dark hero, then turns light once the hero has passed.
  useEffect(() => {
    if (!isHome) return
    const hero = document.querySelector('[data-hero]')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry?.isIntersecting), {
      rootMargin: '-80px 0px 0px 0px',
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [isHome, pathname])

  // The mobile menu only exists on small screens, so close it when the window grows.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 64rem)')
    const close = () => dialog.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  const dark = isHome && !pastHero
  const closeMenu = () => dialog.current?.close()

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${dark ? 'bg-ink text-paper on-dark' : 'bg-paper text-ink'}`}
    >
      <div className="wrap flex h-20 items-center gap-8">
        <Link to={to('home')} aria-label={`${site.name}, ${copy.nav.home}`} className="mr-auto py-3">
          <Logo className="h-[1.2rem] w-auto sm:h-[1.4rem]" />
        </Link>

        <nav aria-label={copy.nav.label} className="hidden lg:block">
          <ul className="flex gap-9">
            {menu.map((page) => (
              <li key={page}>
                <NavLink
                  to={to(page)}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center decoration-2 underline-offset-[6px] hover:underline ${isActive ? 'underline' : ''}`
                  }
                >
                  {copy.nav[page]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <LanguageSwitcher />
        </div>
        <Link
          to={to('contact')}
          className={`button hidden !min-h-11 !px-5 !py-2 lg:inline-flex ${dark ? 'button-paper' : 'button-ink'}`}
        >
          {copy.actions.start}
        </Link>

        <button
          type="button"
          className="-mr-2 min-h-11 px-2 font-medium lg:hidden"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          {copy.nav.menu}
        </button>
      </div>

      {/* A native dialog gives focus trapping, Escape to close and focus return. */}
      <dialog
        ref={dialog}
        aria-label={copy.nav.menu}
        className="bg-ink text-paper on-dark fade-in m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto"
      >
        <div className="wrap flex min-h-full flex-col pb-8">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <Logo className="h-[1.2rem] w-auto sm:h-[1.4rem]" />
            <button type="button" className="-mr-2 min-h-11 px-2 font-medium" onClick={closeMenu}>
              {copy.nav.close}
            </button>
          </div>
          <nav aria-label={copy.nav.label} className="my-auto py-8">
            <ul className="grid gap-1">
              {(['home', ...menu, 'contact'] as MenuPage[]).map((page) => (
                <li key={page}>
                  <NavLink
                    to={to(page)}
                    end={page === 'home'}
                    onClick={closeMenu}
                    className={({ isActive }) => `title block py-2 ${isActive ? 'text-sage' : ''}`}
                  >
                    {copy.nav[page]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-between gap-6">
            <Link to={to('contact')} onClick={closeMenu} className="button button-paper">
              {copy.actions.start}
            </Link>
            <LanguageSwitcher onSwitch={closeMenu} />
          </div>
        </div>
      </dialog>
    </header>
  )
}
