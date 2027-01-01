import { ContactCta } from '../components/ContactCta'
import { Headline } from '../components/Headline'
import { Picture } from '../components/Picture'
import { site } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'

export function About() {
  const { copy } = useLanguage()
  const page = copy.aboutPage
  return (
    <>
      <div className="wrap pt-12 pb-14 md:pt-20 md:pb-20">
        <div className="max-w-[82rem]">
          <Headline lines={page.title} />
        </div>
      </div>

      {!site.founderPortrait && (
        <div className="h-[46vw] max-h-[44rem] min-h-72 overflow-hidden">
          <Picture
            name="kyrenia-harbour"
            alt={page.imageAlt}
            sizes="100vw"
            eager
            className="drift h-full w-full object-cover"
          />
        </div>
      )}

      <section className="wrap band grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="title !text-[clamp(1.9rem,3.2vw,3.4rem)]">{page.intro}</h2>
          {site.founderPortrait && (
            <div className="mt-10">
              <Picture
                name={site.founderPortrait}
                alt={page.portraitAlt}
                sizes="(min-width: 64rem) 38vw, 92vw"
                eager
                className="h-auto w-full"
              />
            </div>
          )}
        </div>
        <div className="lead grid content-start gap-6 lg:col-span-6 lg:col-start-7">
          {page.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-stone">
        <div className="wrap band">
          <h2 className="title mb-12 md:mb-16">{page.disciplinesTitle}</h2>
          <dl>
            {page.disciplines.map((item) => (
              <div key={item.title} className="reveal border-line grid gap-x-16 gap-y-2 border-t py-7 lg:grid-cols-12">
                <dt className="heading lg:col-span-6">{item.title}</dt>
                <dd className="lg:col-span-6">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ink text-paper on-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" aria-hidden>
          <Picture name="karpaz-satellite" alt="" sizes="100vw" className="h-full w-full object-cover" />
        </div>
        <div className="wrap band relative grid gap-x-16 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="title">{page.independentTitle}</h2>
            <p className="lead mt-8 max-w-[32em]">{page.independentBody}</p>
          </div>
          <div className="lg:col-span-5 lg:self-end">
            <h2 className="heading">{page.missionTitle}</h2>
            <p className="mt-4 max-w-[34em]">{page.mission}</p>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  )
}
