import { Headline } from '../components/Headline'
import { imageCredits } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'

export function Credits() {
  const { copy, language } = useLanguage()
  const page = copy.creditsPage
  return (
    <div className="wrap pt-12 pb-24 md:pt-20 md:pb-36">
      <Headline lines={page.title} className="title" />
      <section className="mt-16 grid gap-x-16 gap-y-6 lg:grid-cols-12">
        <h2 className="heading lg:col-span-4">{page.privacyTitle}</h2>
        <div className="grid max-w-[40em] gap-5 lg:col-span-8">
          {page.privacy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section className="mt-20 grid gap-x-16 gap-y-6 lg:grid-cols-12">
        <h2 className="heading lg:col-span-4">{page.imagesTitle}</h2>
        <div className="max-w-[46em] lg:col-span-8">
          <p>{page.imagesIntro}</p>
          <ul className="mt-6">
            {imageCredits.map((credit) => (
              <li key={credit.source} className="border-line border-t py-4">
                {credit.use[language]}
                <br />
                <a className="link" href={credit.source} target="_blank" rel="noreferrer">
                  {credit.author}
                </a>
                {', '}
                <a className="link" href={credit.licenceUrl} target="_blank" rel="noreferrer">
                  {credit.licence}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
