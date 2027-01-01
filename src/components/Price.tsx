import type { Package } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'

/** A starting price. The label always travels with the number. */
export function Price({ item, className = '' }: { item: Package; className?: string }) {
  const { copy } = useLanguage()
  return (
    <p className={className}>
      <span className="text-muted block text-base">{copy.price.from}</span>
      <span className="title whitespace-nowrap">
        €{item.price}
        {item.monthly && <span className="text-[0.42em] tracking-normal">{copy.price.month}</span>}
      </span>
    </p>
  )
}
