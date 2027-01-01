import { ViewTransition } from 'react'
import { Link, useParams } from 'react-router'
import { ContactCta } from '../components/ContactCta'
import { Headline } from '../components/Headline'
import { Picture } from '../components/Picture'
import { projects } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'
import { text } from '../lib/text'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams()
  const { copy, language, to } = useLanguage()
  const project = projects.find((item) => item.slug === slug)
  if (!project?.caseStudy) return <NotFound />

  const { sections, images } = project.caseStudy
  return (
    <>
      <div className="wrap pt-8 pb-12 md:pt-12 md:pb-16">
        <Link to={to('portfolio')} className="link">
          {copy.portfolioPage.back}
        </Link>
        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Headline lines={text(project.title, language)} className="title !text-[clamp(2.4rem,5.6vw,6rem)]" />
          </div>
          <div className="lg:col-span-4">
            <p className="lead">{project.summary[language]}</p>
            <p className="text-muted mt-3">
              {project.categories.map((category) => copy.categories[category]).join(', ')}
            </p>
          </div>
        </div>
        {project.kind === 'concept' && (
          <p className="bg-sage mt-10 inline-block px-4 py-3 font-medium">{copy.portfolioPage.conceptNote}</p>
        )}
      </div>

      <div className="wrap">
        <ViewTransition name={`cover-${project.slug}`} update="none">
          <div className="bg-stone aspect-[4/3] overflow-hidden lg:aspect-[16/9]">
            <Picture
              name={project.cover}
              alt={project.coverAlt[language]}
              sizes="92vw"
              eager
              className="h-full w-full object-cover object-top"
            />
          </div>
        </ViewTransition>
      </div>

      <div className="wrap band grid gap-x-10 gap-y-12 lg:grid-cols-3">
        {sections.map((section) => (
          <section key={section.heading.en} className="border-ink border-t-2 pt-5">
            <h2 className="heading">{section.heading[language]}</h2>
            <p className="mt-4 max-w-[36em]">{section.body[language]}</p>
          </section>
        ))}
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="link justify-self-start font-medium">
            {copy.portfolioPage.visit}
          </a>
        )}
      </div>

      <div className="wrap grid items-start gap-10 pb-24 md:pb-36 lg:grid-cols-12">
        {images.map((image) => (
          <div
            key={image.name}
            className={`border-line border ${image.narrow ? 'mx-auto max-w-[22rem] lg:col-span-4 lg:mx-0 lg:max-w-none' : 'lg:col-span-8'}`}
          >
            <Picture
              name={image.name}
              alt={image.alt[language]}
              sizes={image.narrow ? '(min-width: 64rem) 30vw, 22rem' : '(min-width: 64rem) 62vw, 92vw'}
              className="h-auto w-full"
            />
          </div>
        ))}
      </div>
      <ContactCta title={copy.portfolioPage.next} body={copy.portfolioPage.nextBody} />
    </>
  )
}
