import { useEffect, useRef, ViewTransition } from 'react'
import { Outlet, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { useLanguage } from './i18n/useLanguage'
import { applyHead } from './lib/applyHead'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Credits } from './pages/Credits'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Packages } from './pages/Packages'
import { Portfolio } from './pages/Portfolio'
import { ProjectPage } from './pages/ProjectPage'
import { Services } from './pages/Services'

const pages = (
  <>
    <Route index element={<Home />} />
    <Route path="services" element={<Services />} />
    <Route path="packages" element={<Packages />} />
    <Route path="portfolio" element={<Portfolio />} />
    <Route path="portfolio/:slug" element={<ProjectPage />} />
    <Route path="about" element={<About />} />
    <Route path="contact" element={<Contact />} />
    <Route path="credits" element={<Credits />} />
    <Route path="*" element={<NotFound />} />
  </>
)

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/">{pages}</Route>
        <Route path="/tr">{pages}</Route>
      </Route>
    </Routes>
  )
}

function Layout() {
  const { copy } = useLanguage()
  const { pathname, hash, state } = useLocation()
  const navigation = useNavigationType()
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)

  // After moving to a new page: update the head, go to the top and hand focus to the content.
  useEffect(() => {
    applyHead(pathname)
    if (first.current) {
      first.current = false
      return
    }
    if (navigation === 'POP' || state?.keepScroll) return
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname, hash, state, navigation])

  return (
    <>
      <a
        href="#main"
        className="bg-paper text-ink fixed top-3 left-3 z-50 -translate-y-24 px-5 py-3 focus-visible:translate-y-0"
      >
        {copy.skip}
      </a>
      <Header />
      <ViewTransition>
        <main id="main" ref={main} tabIndex={-1} className="focus:outline-none">
          <Outlet />
        </main>
      </ViewTransition>
      <Footer />
    </>
  )
}
