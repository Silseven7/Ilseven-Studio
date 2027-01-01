import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { ContactCta } from '../components/ContactCta'
import { Headline } from '../components/Headline'
import { Price } from '../components/Price'
import { packages } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'

export function Packages() {
  const { copy, language, to } = useLanguage()
  const page = copy.packagesPage
  return (
    <>
      <div className="wrap grid gap-10 pt-12 pb-16 md:pt-20 md:pb-24 lg:grid-cols-12">
        <div className="lg:col-span-10">
          <Headline lines={page.title} />
        </div>
        <p className="lead lg:col-span-6">{page.intro}</p>
      </div>

      <div className="wrap pb-20 md:pb-32">
        {packages.map((item) => (
          <section
            key={item.id}
            id={item.id}
            className="border-ink grid gap-x-10 gap-y-8 border-t-2 py-10 md:grid-cols-2 md:py-14 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <h2 className="title !text-[clamp(1.9rem,3vw,3.1rem)]">{item.name[language]}</h2>
              <p className="text-muted mt-4 max-w-[28em]">{item.summary[language]}</p>
            </div>
            <div className="lg:col-span-5">
              <h3 className="text-muted">{page.includes}</h3>
              <ul className="mt-2">
                {item.includes[language].map((line) => (
                  <li key={line} className="border-line border-b py-3 last:border-b-0">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-start gap-8 md:col-span-2 md:flex-row md:items-end md:justify-between lg:col-span-3 lg:flex-col lg:items-start">
              <Price item={item} />
              <Link to={`${to('contact')}?interest=${item.id}`} className="button button-ink lg:w-full lg:justify-between">
                {page.enquire[item.id]}
                <ArrowUpRight size={20} aria-hidden />
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-stone">
        <div className="wrap band grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <h2 className="title lg:col-span-4">{page.notesTitle}</h2>
          <dl className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-8">
            {page.notes.map((note) => (
              <div key={note.heading}>
                <dt className="heading">{note.heading}</dt>
                <dd className="mt-3 max-w-[32em]">{note.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactCta />
    </>
  )
}
