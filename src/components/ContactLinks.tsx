import { site } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'
import { emailLink, whatsappLink } from '../lib/enquiry'

/** True when at least one direct contact method is filled in. */
export const hasContact = Boolean(site.contact.email || site.contact.whatsapp || site.contact.phone)

/** Lists only the contact methods that are filled in in site.config.ts. */
export function ContactLinks() {
  const { copy } = useLanguage()
  const { email, whatsapp, phone } = site.contact
  return (
    <ul className="grid justify-items-start gap-3">
      {email && (
        <li>
          <a className="link wrap-anywhere" href={emailLink(email)}>
            {email}
          </a>
        </li>
      )}
      {whatsapp && (
        <li>
          <a className="link" href={whatsappLink(whatsapp)} target="_blank" rel="noreferrer">
            {copy.contactPage.whatsapp}
          </a>
        </li>
      )}
      {phone && (
        <li>
          <a className="link" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>
            {phone}
          </a>
        </li>
      )}
    </ul>
  )
}
