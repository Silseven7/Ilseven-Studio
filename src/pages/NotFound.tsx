import { Link } from 'react-router'
import { Headline } from '../components/Headline'
import { useLanguage } from '../i18n/useLanguage'

export function NotFound() {
  const { copy, to } = useLanguage()
  return (
    <div className="wrap pt-12 pb-32 md:pt-20 md:pb-48">
      <Headline lines={copy.notFound.title} />
      <p className="lead mt-8 mb-10">{copy.notFound.body}</p>
      <Link to={to('home')} className="button button-ink">
        {copy.notFound.home}
      </Link>
    </div>
  )
}
