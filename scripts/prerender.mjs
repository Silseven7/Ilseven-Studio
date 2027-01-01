// Runs after the build. Writes every page as static HTML in both languages,
// plus sitemap.xml, robots.txt and the Cloudflare headers file.
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { getOrigin } from './origin.ts'

const dist = path.resolve('dist')
const server = pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href
const { allPaths, getHead, render, switchLanguage } = await import(server)
const origin = getOrigin()
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const escape = (value) =>
  String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

// Load the main font with the page, so headlines do not change shape.
const font = (await readdir(path.join(dist, 'assets'))).find((file) => /^mona-sans-latin-wdth-normal.*\.woff2$/.test(file))
if (!font) throw new Error('Main font file not found in the build.')

function page(pathname) {
  const head = getHead(pathname, origin)
  const tags = head.tags.map(({ tag, attributes, content }) => {
    const list = Object.entries(attributes).map(([name, value]) => ` ${name}="${escape(value)}"`)
    return `<${tag}${list.join('')} data-head="">${tag === 'script' ? `${content}</script>` : ''}`
  })
  const html = [
    `<title>${escape(head.title)}</title>`,
    `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
    ...tags,
  ].join('\n    ')
  // Functions, so that "$" in the content is never read as a replacement pattern.
  return template
    .replace('<html lang="en">', () => `<html lang="${head.language}">`)
    .replace('<!--head-->', () => html)
    .replace('<!--app-->', () => render(pathname))
}

async function write(file, content) {
  const target = path.join(dist, file)
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, content)
}

const addresses = allPaths.flatMap((bare) => [bare, switchLanguage(bare, 'tr')])
for (const address of addresses) {
  await write(address === '/' ? 'index.html' : `${address.slice(1)}.html`, page(address))
}
// Cloudflare Pages serves the nearest 404.html, so each language gets its own.
await write('404.html', page('/404'))
await write('tr/404.html', page('/tr/404'))

const urls = addresses.map((address) => {
  const alternates = ['en', 'tr'].map(
    (language) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${origin}${switchLanguage(address, language)}"/>`,
  )
  return `  <url>\n    <loc>${origin}${address}</loc>\n${alternates.join('\n')}\n  </url>`
})
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)

// The one inline script (remembered language) is allowed by its hash.
const inline = template.match(/<script>([\s\S]*?)<\/script>/)[1]
const hash = createHash('sha256').update(inline).digest('base64')
await write(
  '_headers',
  `/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${hash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/images/*
  Cache-Control: public, max-age=604800
`,
)

await rm('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${addresses.length + 2} pages for ${origin}`)
