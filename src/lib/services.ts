import type { PackageId } from '../config/site.config'
import type { ServiceId } from '../i18n/en'

/** Order, image and matching package for each service. The words live in src/i18n. */
export const services: { id: ServiceId; image: string; position?: string; package: PackageId }[] = [
  { id: 'web', image: 'avlu-desktop', position: 'object-left-top', package: 'website-launch' },
  { id: 'film', image: 'lens', position: 'object-right', package: 'content-production' },
  { id: 'social', image: 'cyprus-coffee', package: 'digital-growth' },
  { id: 'software', image: 'masa-desktop', position: 'object-left-top', package: 'business-solutions' },
]
