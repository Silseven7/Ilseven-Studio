import { site } from '../src/config/site.config.ts'

/**
 * The site's public address, used for canonical links, the sitemap and social images.
 * Order: SITE_URL variable, site.config.ts, the Cloudflare Pages address, then a default.
 */
export function getOrigin() {
  const { SITE_URL, CF_PAGES_URL } = process.env
  // Cloudflare gives each deployment its own address: https://<id>.<project>.pages.dev
  const cloudflare = CF_PAGES_URL?.replace(/^https:\/\/[^.]+\.([^.]+\.pages\.dev)\/?$/, 'https://$1')
  return (SITE_URL || site.url || cloudflare || 'https://ilseven-studio.pages.dev').replace(/\/+$/, '')
}
