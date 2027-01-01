import { ArrowUpRight, Copy as CopyIcon } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { packages, site } from '../config/site.config'
import { useLanguage } from '../i18n/useLanguage'
import { emailLink, enquiryText, validate, whatsappLink, type Enquiry, type EnquiryErrors } from '../lib/enquiry'
import { services } from '../lib/services'

type Channel = 'whatsapp' | 'email' | 'copy'
type Status = 'openedWhatsapp' | 'openedEmail' | 'copied' | 'copyFailed'

/**
 * Prepares a message and hands it to the customer's own WhatsApp or email app.
 * The site cannot know whether they press send, so it never claims that they did.
 */
export function EnquiryForm() {
  const { copy, language } = useLanguage()
  const { form } = copy
  const [params] = useSearchParams()
  const element = useRef<HTMLFormElement>(null)
  const interest = useRef<HTMLSelectElement>(null)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status | null>(null)
  const [message, setMessage] = useState('')

  // Buttons around the site link here with ?interest=…, which preselects the field.
  const wanted = params.get('interest')
  useEffect(() => {
    if (wanted && interest.current) {
      const known = [...interest.current.options].some((option) => option.value === wanted)
      if (known) interest.current.value = wanted
    }
  }, [wanted])

  function interestName(id: string) {
    if (id === 'not-sure') return form.notSure
    const service = services.find((item) => item.id === id)
    if (service) return copy.services[service.id].title
    return packages.find((item) => item.id === id)?.name[language] ?? ''
  }

  function read(): Enquiry {
    const data = new FormData(element.current!)
    const value = (name: string) => String(data.get(name) ?? '')
    return {
      name: value('name'),
      business: value('business'),
      email: value('email'),
      service: interestName(value('service')),
      budget: form.budgets[Number(value('budget') || Number.NaN)] ?? '',
      description: value('description'),
    }
  }

  async function prepare(channel: Channel) {
    const enquiry = read()
    const found = validate(enquiry, copy)
    setErrors(found)
    const firstError = Object.keys(found)[0]
    if (firstError) {
      setStatus(null)
      element.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus()
      return
    }

    const text = enquiryText(enquiry, copy)
    setMessage(text)
    if (channel === 'whatsapp' && site.contact.whatsapp) {
      window.open(whatsappLink(site.contact.whatsapp, text), '_blank', 'noopener')
      setStatus('openedWhatsapp')
    } else if (channel === 'email' && site.contact.email) {
      window.location.assign(
        emailLink(site.contact.email, `${form.messageTitle}: ${enquiry.business || enquiry.name}`, text),
      )
      setStatus('openedEmail')
    } else {
      try {
        await navigator.clipboard.writeText(text)
        setStatus('copied')
      } catch {
        setStatus('copyFailed')
      }
    }
  }

  // Pressing Enter uses the first channel that is available.
  const defaultChannel: Channel = site.contact.whatsapp ? 'whatsapp' : site.contact.email ? 'email' : 'copy'
  function onSubmit(event: FormEvent) {
    event.preventDefault()
    void prepare(defaultChannel)
  }

  const channels: { id: Channel; label: string; available: boolean }[] = [
    { id: 'whatsapp', label: form.viaWhatsapp, available: Boolean(site.contact.whatsapp) },
    { id: 'email', label: form.viaEmail, available: Boolean(site.contact.email) },
    { id: 'copy', label: form.copy, available: true },
  ]
  const hasErrors = Object.keys(errors).length > 0

  return (
    <form ref={element} onSubmit={onSubmit} noValidate className="grid gap-9">
      <p className="text-muted">{form.required}</p>

      <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        <Field id="name" label={form.name} error={errors.name}>
          <input id="name" name="name" className="field" autoComplete="name" required {...invalid('name', errors.name)} />
        </Field>
        <Field id="business" label={form.business} optional={form.optional}>
          <input id="business" name="business" className="field" autoComplete="organization" />
        </Field>
        <Field id="email" label={form.email} error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            className="field"
            autoComplete="email"
            required
            {...invalid('email', errors.email)}
          />
        </Field>
        <Field id="budget" label={form.budget} optional={form.optional}>
          <select id="budget" name="budget" className="field" defaultValue="">
            <option value="">{form.choose}</option>
            {form.budgets.map((budget, index) => (
              <option key={budget} value={index}>
                {budget}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="service" label={form.service} optional={form.optional}>
        <select id="service" name="service" ref={interest} className="field" defaultValue="">
          <option value="">{form.choose}</option>
          <optgroup label={form.servicesGroup}>
            {services.map(({ id }) => (
              <option key={id} value={id}>
                {copy.services[id].title}
              </option>
            ))}
          </optgroup>
          <optgroup label={form.packagesGroup}>
            {packages.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name[language]}
              </option>
            ))}
          </optgroup>
          <option value="not-sure">{form.notSure}</option>
        </select>
      </Field>

      <Field id="description" label={form.description} hint={form.descriptionHint} error={errors.description}>
        <textarea
          id="description"
          name="description"
          rows={5}
          maxLength={1500}
          className="field resize-y"
          required
          {...invalid('description', errors.description, 'description-hint')}
        />
      </Field>

      <div>
        <div className="flex flex-wrap gap-3">
          {channels
            .filter((channel) => channel.available)
            .map((channel) => {
              const main = channel.id === defaultChannel
              return (
                <button
                  key={channel.id}
                  type={main ? 'submit' : 'button'}
                  onClick={main ? undefined : () => void prepare(channel.id)}
                  className={`button grow sm:grow-0 ${main ? 'button-ink' : 'button-line'}`}
                >
                  {channel.label}
                  {channel.id === 'copy' ? <CopyIcon size={18} aria-hidden /> : <ArrowUpRight size={20} aria-hidden />}
                </button>
              )
            })}
        </div>
        <p className="text-muted mt-4 text-[0.9375rem]">{form.privacy}</p>
      </div>

      <div role="status" className="empty:hidden">
        {hasErrors && <p className="text-error font-medium">{form.errors.summary}</p>}
        {!hasErrors && status && <p className="border-olive border-l-2 pl-4 font-medium">{form[status]}</p>}
      </div>
      {!hasErrors && status && (
        <div>
          <label htmlFor="preview" className="font-medium">
            {form.previewLabel}
          </label>
          <textarea
            id="preview"
            readOnly
            value={message}
            rows={Math.min(14, message.split('\n').length + 2)}
            onFocus={(event) => event.currentTarget.select()}
            className="bg-stone mt-2 block w-full p-5"
          />
        </div>
      )}
    </form>
  )
}

function invalid(name: string, error?: string, hintId?: string) {
  const describedBy = [hintId, error && `${name}-error`].filter(Boolean).join(' ')
  return { 'aria-invalid': Boolean(error), 'aria-describedby': describedBy || undefined }
}

interface FieldProps {
  id: string
  label: string
  optional?: string
  hint?: string
  error?: string
  children: ReactNode
}

function Field({ id, label, optional, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
        {optional && <span className="text-muted font-normal"> ({optional})</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-error mt-2 font-medium">
          {error}
        </p>
      )}
    </div>
  )
}
