import { ContactLinks, hasContact } from '../components/ContactLinks'
import { EnquiryForm } from '../components/EnquiryForm'
import { Headline } from '../components/Headline'
import { useLanguage } from '../i18n/useLanguage'

export function Contact() {
  const { copy } = useLanguage()
  const page = copy.contactPage
  return (
    <div className="wrap pt-12 pb-24 md:pt-20 md:pb-36">
      <Headline lines={page.title} />
      <div className="mt-12 grid gap-x-16 gap-y-14 md:mt-20 lg:grid-cols-12">
        <div className="grid content-start gap-10 lg:col-span-4">
          <p className="lead">{page.intro}</p>
          {hasContact ? (
            <div>
              <h2 className="heading mb-4">{page.directTitle}</h2>
              <ContactLinks />
            </div>
          ) : (
            <p className="border-olive border-l-2 pl-4">{page.notReady}</p>
          )}
          <p className="text-muted">{page.based}</p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <EnquiryForm />
        </div>
      </div>
    </div>
  )
}
