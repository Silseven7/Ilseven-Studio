import { ViewTransition } from 'react'
import { Link } from 'react-router'
import type { Project } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'
import { text } from '../lib/text'
import { Picture } from './Picture'

interface ProjectCardProps {
  project: Project
  sizes: string
  eager?: boolean
  /** Heading level, so the page outline stays in order. */
  heading?: 'h2' | 'h3'
}

export function ProjectCard({ project, sizes, eager, heading: Heading = 'h3' }: ProjectCardProps) {
  const { copy, language, to } = useLanguage()
  const isConcept = project.kind === 'concept'

  const card = (
    <>
      <ViewTransition name={`cover-${project.slug}`} update="none">
        <div className="shot aspect-[4/3]">
          <Picture
            name={project.cover}
            alt={project.coverAlt[language]}
            sizes={sizes}
            eager={eager}
            className="h-full w-full object-cover"
          />
        </div>
      </ViewTransition>
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <Heading className="heading">{text(project.title, language)}</Heading>
        <p className={isConcept ? 'bg-sage shrink-0 px-2 py-0.5 text-[0.9375rem] font-medium' : 'text-muted shrink-0 text-[0.9375rem]'}>
          {copy.kind[project.kind]}
        </p>
      </div>
      <p className="text-muted mt-2 max-w-[38em]">{project.summary[language]}</p>
      <p className="text-muted mt-3 text-[0.9375rem]">
        {project.categories.map((category) => copy.categories[category]).join(', ')}
        {project.temporaryCover && ` · ${copy.temporaryCover}`}
      </p>
      {project.caseStudy && (
        <span className="link mt-4 inline-block font-medium">
          {isConcept ? copy.portfolioPage.view : copy.portfolioPage.viewProject}
        </span>
      )}
    </>
  )

  return (
    <article className="fade-in">
      {project.caseStudy ? (
        <Link to={to('portfolio', project.slug)} className="block">
          {card}
        </Link>
      ) : (
        card
      )}
      {!project.caseStudy && project.link && (
        <a href={project.link} target="_blank" rel="noreferrer" className="link mt-4 inline-block font-medium">
          {copy.portfolioPage.visit}
        </a>
      )}
    </article>
  )
}
