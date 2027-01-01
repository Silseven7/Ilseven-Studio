import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { ContactCta } from '../components/ContactCta'
import { Headline } from '../components/Headline'
import { Picture } from '../components/Picture'
import { Price } from '../components/Price'
import { ProjectCard } from '../components/ProjectCard'
import { packages, projects } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'
import { services } from '../lib/services'

export function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <ServiceOverview />
      <SelectedWork />
      <Process />
      <Prices />
      <ContactCta />
    </>
  )
}

function Hero() {
  const { copy, language, to } = useLanguage()
  return (
    <section
      data-hero
      data-language={language}
      className="hero bg-ink text-paper on-dark relative flex flex-col overflow-hidden"
    >
      <div className="wrap relative z-10 pt-6 lg:pt-8">
        <Headline lines={copy.home.headline} className="display hero-title" />
      </div>
      <div className="hero-island arrive pointer-events-none">
        <Picture
          name="cyprus-island"
          alt={copy.home.imageAlt}
          sizes="(min-width: 64rem) 89vw, 140vw"
          eager
          className="h-auto w-full"
        />
      </div>
      <div className="wrap relative z-10 mt-auto flex flex-col gap-8 pb-8 lg:items-end">
        <div className="lg:w-[31vw] lg:min-w-[21rem]">
          <p className="lead">{copy.home.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Link to={to('contact')} className="button button-paper grow sm:grow-0">
              {copy.actions.start}
              <ArrowUpRight size={20} aria-hidden />
            </Link>
            <Link to={to('portfolio')} className="button button-line grow sm:grow-0">
              {copy.actions.explore}
            </Link>
          </div>
          <p className="text-line mt-5 text-[0.9375rem]">{copy.home.imageNote}</p>
        </div>
      </div>
    </section>
  )
}

function Statement() {
  const { copy } = useLanguage()
  return (
    <section className="wrap band grid gap-10 lg:grid-cols-12">
      <h2 className="title reveal lg:col-span-8">{copy.home.statement}</h2>
      <p className="lead reveal lg:col-span-4 lg:pt-2">{copy.home.statementBody}</p>
    </section>
  )
}

function ServiceOverview() {
  const { copy, to } = useLanguage()
  const [active, setActive] = useState(0)
  return (
    <section className="bg-stone">
      <div className="wrap band grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="heading mb-8 md:mb-12">{copy.home.servicesTitle}</h2>
          <ul>
            {services.map((service, index) => (
              <li key={service.id} className="border-line border-t last:border-b">
                <Link
                  to={`${to('services')}#${service.id}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group block py-7 md:py-9"
                >
                  <h3 className="title group-hover:text-olive !text-[clamp(1.7rem,3.1vw,3.4rem)] transition-colors duration-300">
                    {copy.services[service.id].title}
                  </h3>
                  <p className="text-muted mt-3 max-w-[34em]">{copy.services[service.id].short}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link to={to('services')} className="link mt-10 inline-block font-medium">
            {copy.actions.allServices}
          </Link>
        </div>
        {/* Shows the service being pointed at. Decorative, so small screens and screen readers skip it. */}
        <div className="hidden lg:col-span-5 lg:block" aria-hidden>
          <div className="sticky top-28 aspect-[4/5] overflow-hidden">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`absolute inset-0 transition-opacity duration-500 ${index === active ? 'opacity-100' : 'opacity-0'}`}
              >
                <Picture
                  name={service.image}
                  alt=""
                  sizes="(min-width: 64rem) 75vw, 1px"
                  className={`h-full w-full object-cover ${service.position ?? ''}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Widths that give the grid its uneven rhythm. Repeats for every four projects. */
const spans = ['lg:col-span-7', 'lg:col-span-5 lg:mt-40', 'lg:col-span-5', 'lg:col-span-7 lg:mt-24']

function SelectedWork() {
  const { copy, to } = useLanguage()
  return (
    <section className="wrap band">
      <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 md:mb-16">
        <h2 className="title">{copy.home.workTitle}</h2>
        <Link to={to('portfolio')} className="link font-medium">
          {copy.actions.allWork}
        </Link>
      </div>
      <div className="grid gap-x-10 gap-y-16 lg:grid-cols-12">
        {projects
          .filter((project) => project.featured)
          .map((project, index) => (
            <div key={project.slug} className={`reveal ${spans[index % spans.length]}`}>
              <ProjectCard project={project} sizes="(min-width: 64rem) 55vw, 92vw" />
            </div>
          ))}
      </div>
    </section>
  )
}

function Process() {
  const { copy } = useLanguage()
  return (
    <section className="bg-ink text-paper on-dark">
      <div className="wrap band">
        <h2 className="title mb-14 md:mb-24">{copy.home.processTitle}</h2>
        <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {copy.home.process.map((step, index) => (
            <li key={step.title} className="reveal border-muted border-t pt-5">
              <span className="text-sage font-medium" aria-hidden>
                {index + 1}
              </span>
              <h3 className="heading mt-8 xl:mt-16">{step.title}</h3>
              <p className="text-line mt-3 max-w-[26em]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Prices() {
  const { copy, language, to } = useLanguage()
  return (
    <section className="wrap band">
      <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-12">
        <h2 className="title lg:col-span-7">{copy.home.pricesTitle}</h2>
        <p className="lead lg:col-span-5">{copy.home.pricesBody}</p>
      </div>
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
        {packages.map((item) => (
          <li key={item.id} className="border-ink border-t-2 pt-5">
            <h3 className="heading">
              <Link to={`${to('packages')}#${item.id}`} className="underline-offset-[6px] hover:underline">
                {item.name[language]}
              </Link>
            </h3>
            <Price item={item} className="mt-8" />
          </li>
        ))}
      </ul>
      <Link to={to('packages')} className="link mt-12 inline-block font-medium">
        {copy.actions.allPackages}
      </Link>
    </section>
  )
}
