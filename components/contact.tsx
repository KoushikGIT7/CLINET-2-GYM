'use client'

import { ArrowUpRight, Check } from 'lucide-react'
import { useState } from 'react'
import { site, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { DisplayHeading, Eyebrow } from './section-heading'

const interests = ['Free trial', 'Membership', 'Personal training'] as const
const times = ['Morning', 'Afternoon', 'Evening'] as const

type Errors = Partial<Record<'name' | 'phone', string>>

const inputCls =
  'h-14 w-full rounded-sm border bg-background px-4 text-base text-foreground placeholder:text-muted-foreground transition-[border-color,box-shadow] duration-300 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15'

export function Contact() {
  const [interest, setInterest] = useState<(typeof interests)[number]>('Free trial')
  const [time, setTime] = useState<(typeof times)[number]>('Evening')
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').replace(/[\s-]/g, '')
    const note = String(data.get('message') ?? '').trim().slice(0, 500)

    const next: Errors = {}
    if (name.length < 2) next.name = 'Please enter your name.'
    if (!/^(\+?91)?0?[6-9]\d{9}$/.test(phone)) next.phone = 'Enter a valid 10-digit mobile number.'
    setErrors(next)
    if (Object.keys(next).length) return

    const message = [
      `Hi The Fit Garage, I'd like to enquire about: ${interest}.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Best time to visit: ${time}`,
      note && `Note: ${note}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-border bg-card py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Eyebrow>Free trial</Eyebrow>
          <DisplayHeading lines={['Your first', 'session is', <span key="o" className="text-glow text-primary">on us.</span>]} />
          <p data-reveal="" className="max-w-sm leading-relaxed text-muted-foreground">
            Tell us a little about you. Your enquiry goes straight to our front desk on WhatsApp, and we&apos;ll confirm a
            time that suits you.
          </p>
          <a
            data-reveal=""
            href={site.phoneHref}
            className="mt-4 font-display text-4xl text-foreground transition-colors hover:text-primary md:text-5xl"
          >
            {site.phoneDisplay}
          </a>
        </div>

        <form noValidate onSubmit={onSubmit} data-reveal="" className="flex flex-col gap-6 lg:col-span-7">
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              I&apos;m interested in
            </legend>
            <div className="flex flex-wrap gap-2">
              {interests.map((opt) => (
                <label
                  key={opt}
                  className={cn(
                    'flex h-11 cursor-pointer items-center rounded-full border px-5 text-sm font-semibold uppercase tracking-[0.12em] transition-[background-color,color,border-color] duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                    interest === opt
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:text-foreground',
                  )}
                >
                  <input
                    type="radio"
                    name="interest"
                    value={opt}
                    checked={interest === opt}
                    onChange={() => setInterest(opt)}
                    className="sr-only"
                  />
                  {opt}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Name
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                maxLength={60}
                placeholder="Your full name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={cn(inputCls, errors.name ? 'border-destructive' : 'border-border')}
              />
              {errors.name && (
                <p id="name-error" className="text-sm text-primary">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Mobile
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={16}
                placeholder="98765 43210"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={cn(inputCls, errors.phone ? 'border-destructive' : 'border-border')}
              />
              {errors.phone && (
                <p id="phone-error" className="text-sm text-primary">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Best time to visit
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {times.map((t) => (
                <label
                  key={t}
                  className={cn(
                    'flex h-12 cursor-pointer items-center justify-center rounded-sm border text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                    time === t ? 'border-foreground text-foreground' : 'border-border text-muted-foreground hover:text-foreground',
                  )}
                >
                  <input type="radio" name="time" value={t} checked={time === t} onChange={() => setTime(t)} className="sr-only" />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Anything we should know? <span className="normal-case tracking-normal">(optional)</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              maxLength={500}
              placeholder="Goals, injuries, questions…"
              className={cn(inputCls, 'h-auto border-border py-4 leading-relaxed')}
            />
          </div>

          <button
            type="submit"
            className="btn-glow group inline-flex h-16 items-center justify-center gap-3 rounded-sm bg-primary px-8 text-base font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:-translate-y-0.5"
          >
            Send enquiry on WhatsApp
            <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
          </button>

          <p role="status" className="min-h-6 text-sm text-muted-foreground">
            {sent ? (
              <span className="panel-in flex items-center gap-2 text-foreground">
                <Check className="size-4 text-primary" aria-hidden="true" />
                WhatsApp opened with your enquiry &mdash; press send there to deliver it.
              </span>
            ) : (
              'Opens WhatsApp with your details filled in. Nothing is stored on this website.'
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
