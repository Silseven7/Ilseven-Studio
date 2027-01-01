import { useState } from 'react'
import { ContactCta } from '../components/ContactCta'
import { Headline } from '../components/Headline'
import { ProjectCard } from '../components/ProjectCard'
import { projects, type Category } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'

const filters: (Category | 'all')[] = ['all', 'web', 'software', 'content', 'community']

export function Portfolio() {
  const { copy } = useLanguage()
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const shown = projects.filter((project) => filter === 'all' || project.categories.includes(filter))
  const count = (id: Category | 'all') =>
    projects.filter((project) => id === 'all' || project.categories.includes(id)).length

  return (
    <>
      <div className="wrap grid items-end gap-8 pt-12 pb-12 md:pt-20 md:pb-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Headline lines={copy.portfolioPage.title} />
        </div>
        <p className="lead lg:col-span-6">{copy.portfolioPage.intro}</p>
      </div>

      <div className="wrap pb-24 md:pb-36">
        <div role="group" aria-label={copy.portfolioPage.filter} className="border-ink mb-12 flex flex-wrap gap-x-8 border-t-2 pt-3">
          {filters.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`min-h-11 decoration-2 underline-offset-[7px] hover:text-ink ${
                filter === id ? 'font-semibold underline' : 'text-muted'
              }`}
            >
              {id === 'all' ? copy.portfolioPage.all : copy.categories[id]} ({count(id)})
            </button>
          ))}
        </div>
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {shown.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              heading="h2"
              sizes="(min-width: 48rem) 46vw, 92vw"
              eager={index < 2}
            />
          ))}
        </div>
      </div>
      <ContactCta title={copy.portfolioPage.next} body={copy.portfolioPage.nextBody} />
    </>
  )
}
