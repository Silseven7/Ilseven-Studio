import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/useLanguage'

interface ContactCtaProps {
  title?: string
  body?: string
}

export function ContactCta({ title, body }: ContactCtaProps) {
  const { copy, to } = useLanguage()
  return (
    <section className="bg-olive text-paper on-dark">
      <div className="wrap band">
        <h2 className="display reveal max-w-[11em]">{title ?? copy.cta.title}</h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-12 gap-y-7 md:mt-16">
          <Link to={to('contact')} className="button button-paper">
            {copy.actions.start}
            <ArrowUpRight size={20} aria-hidden />
          </Link>
          <p className="lead max-w-[28em]">{body ?? copy.cta.body}</p>
        </div>
      </div>
    </section>
  )
}
