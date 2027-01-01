import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'

export { allPaths, switchLanguage } from './lib/routes'
export { getHead } from './lib/seo'

/** Renders one address to HTML. Used by scripts/prerender.mjs after the build. */
export function render(pathname: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={pathname}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
