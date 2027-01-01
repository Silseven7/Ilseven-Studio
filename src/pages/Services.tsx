import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { ContactCta } from '../components/ContactCta'
import { Headline } from '../components/Headline'
import { Picture } from '../components/Picture'
import { packages } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'
import { services } from '../lib/services'

export function Services() {
  const { copy, to } = useLanguage()
  return (
    <>
      <div className="wrap grid gap-10 pt-12 pb-20 md:pt-20 md:pb-28 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <Headline lines={copy.servicesPage.title} />
        </div>
        <p className="lead lg:col-span-5">{copy.servicesPage.intro}</p>
      </div>

      {services.map((service, index) => {
        const words = copy.services[service.id]
        const offer = packages.find((item) => item.id === service.package)!
        return (
          <section key={service.id} id={service.id} className={index % 2 === 0 ? 'bg-stone' : ''}>
            <div className="wrap py-20 md:py-32">
              <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
                <h2 className="title reveal lg:col-span-7">{words.title}</h2>
                <p className="lead reveal lg:col-span-5 lg:pt-2">{words.lead}</p>
              </div>
              <div className="mt-12 grid gap-x-16 gap-y-12 md:mt-16 lg:grid-cols-12">
                <div className="shot reveal aspect-[4/3] self-start lg:col-span-7">
                  <Picture
                    name={service.image}
                    alt=""
                    sizes="(min-width: 64rem) 56vw, 92vw"
                    eager={index === 0}
                    className={`h-full w-full object-cover ${service.position ?? ''}`}
                  />
                </div>
                <div className="flex flex-col lg:col-span-5">
                  <h3 className="text-muted">{copy.servicesPage.benefits}</h3>
                  <dl className="mt-4">
                    {words.benefits.map((benefit) => (
                      <div key={benefit.heading} className="border-line border-t py-5">
                        <dt className="heading">{benefit.heading}</dt>
                        <dd className="text-muted mt-2 max-w-[36em]">{benefit.body}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="border-line border-t pt-5">
                    <span className="text-muted">{copy.servicesPage.goodFor}: </span>
                    {words.goodFor}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
                    <Link to={`${to('contact')}?interest=${service.id}`} className="button button-ink">
                      {words.cta}
                      <ArrowUpRight size={20} aria-hidden />
                    </Link>
                    <Link to={`${to('packages')}#${offer.id}`} className="link font-medium">
                      {copy.price.from} €{offer.price}
                      {offer.monthly && copy.price.month}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}
      <ContactCta />
    </>
  )
}
