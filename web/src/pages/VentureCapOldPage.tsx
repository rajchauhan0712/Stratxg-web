import { useState } from 'react'
import type { FormEvent } from 'react'
import { toast } from 'sonner'
import { venturecapOld } from '../content/venturecap'
import { pageSeo } from '../content/seo'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'

type FormState = {
  name: string
  email: string
  phone: string
  industry: string
  contactName: string
  address: string
}

const initial: FormState = {
  name: '',
  email: '',
  phone: '',
  industry: '',
  contactName: '',
  address: '',
}

export function VentureCapOldPage() {
  const seo = pageSeo.venturecapOld
  const [form, setForm] = useState<FormState>(initial)
  const [submitting, setSubmitting] = useState(false)
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error('Please fill in company name, email, and phone.')
      return
    }

    setSubmitting(true)
    try {
      if (endpoint) {
        const body = new FormData()
        body.append('action', 'submit')
        body.append('name', form.name)
        body.append('email', form.email)
        body.append('phone', form.phone)
        body.append(
          'message',
          [
            'VentureCap enquiry',
            `Company: ${form.name}`,
            `Industry: ${form.industry}`,
            `Contact: ${form.contactName}`,
            `Address: ${form.address}`,
          ].join('\n'),
        )
        const res = await fetch(endpoint, { method: 'POST', body })
        if (!res.ok) throw new Error('Request failed')
        toast.success('Your message has been submitted successfully')
        setForm(initial)
      } else {
        const subject = encodeURIComponent('Startup Query Details')
        const body = encodeURIComponent(
          `Company Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nIndustry: ${form.industry}\nContact: ${form.contactName}\nAddress: ${form.address}`,
        )
        window.location.href = `mailto:info@stratxg.com?subject=${subject}&body=${body}`
        toast.message('Opening your email client…')
      }
    } catch {
      toast.error('Sorry, there was an error. Please try again later.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        noIndex
      />
      <PageHero
        title={venturecapOld.pageTitle.title}
        subtitle={venturecapOld.pageTitle.subtitle}
        background={venturecapOld.pageTitle.background}
      />

      <Section>
        <div className="space-y-12">
          {venturecapOld.intro.map((row) => (
            <div
              key={row.body}
              className="grid items-center gap-8 md:grid-cols-2"
            >
              <img
                src={row.image}
                alt=""
                className={`w-full rounded-2xl border border-line object-cover ${
                  row.imageFirst ? '' : 'md:order-2'
                }`}
              />
              <p
                className={`text-lg leading-relaxed text-ink-muted ${
                  row.imageFirst ? '' : 'md:order-1'
                }`}
              >
                {row.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          {venturecapOld.closing.map((line) => (
            <h2 key={line} className="text-2xl md:text-3xl text-balance text-ink">
              {line}
            </h2>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="mx-auto mt-10 max-w-2xl space-y-4 rounded-2xl border border-line bg-surface-elevated p-6 md:p-8"
          noValidate
        >
          {(
            [
              ['name', 'Company Name*', 'text'],
              ['email', 'Email*', 'email'],
              ['phone', 'Phone*', 'tel'],
              ['industry', 'Industry Type', 'text'],
              ['contactName', 'Contact person Name', 'text'],
            ] as const
          ).map(([key, label, type]) => (
            <label key={key} className="block">
              <span className="mb-1.5 block font-display text-sm text-ink">
                {label}
              </span>
              <input
                type={type}
                value={form[key]}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [key]: e.target.value }))
                }
                className="w-full rounded-md border border-line bg-surface px-3 py-2.5 text-base text-ink outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-accent/40"
              />
            </label>
          ))}
          <label className="block">
            <span className="mb-1.5 block font-display text-sm text-ink">
              Address
            </span>
            <textarea
              rows={5}
              value={form.address}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, address: e.target.value }))
              }
              className="w-full rounded-md border border-line bg-surface px-3 py-2.5 text-base text-ink outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-accent/40"
            />
          </label>
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Sending…' : 'Submit'}
          </Button>
        </form>
      </Section>
    </>
  )
}
