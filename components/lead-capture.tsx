'use client'

import { ArrowRight, Check, MessageCircle, Phone, ShieldCheck, Ticket, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { INTRO_DONE_EVENT, LEAD_EVENT, LEAD_STORAGE_KEY, isValidIndianMobile, openLead } from '@/lib/lead'
import { site, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { setScrollLocked } from './smooth-scroll'

const goals = ['Fat loss', 'Muscle gain', 'Strength', 'Get fit'] as const
const slots = ['Morning', 'Evening'] as const

export function LeadButton({
  children,
  className,
  source = 'button',
}: {
  children: React.ReactNode
  className?: string
  source?: string
}) {
  return (
    <button type="button" onClick={() => openLead(source)} className={className}>
      {children}
    </button>
  )
}

function hasClaimed() {
  try {
    return localStorage.getItem(LEAD_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function LeadModal() {
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [goal, setGoal] = useState<(typeof goals)[number]>('Fat loss')
  const [slot, setSlot] = useState<(typeof slots)[number]>('Evening')
  const [error, setError] = useState('')
  const phoneRef = useRef<HTMLInputElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const exitShown = useRef(false)
  const titleId = useId()
  const errorId = useId()

  const show = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement
    setDone(hasClaimed())
    setOpen(true)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    lastFocus.current?.focus?.()
  }, [])

  useEffect(() => {
    const onOpen = () => show()
    const onIntro = () => {
      if (!hasClaimed()) window.setTimeout(show, 700)
    }
    const onLeave = (e: MouseEvent) => {
      if (e.clientY > 8 || exitShown.current || hasClaimed()) return
      exitShown.current = true
      show()
    }
    window.addEventListener(LEAD_EVENT, onOpen)
    window.addEventListener(INTRO_DONE_EVENT, onIntro)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener(LEAD_EVENT, onOpen)
      window.removeEventListener(INTRO_DONE_EVENT, onIntro)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [show])

  useEffect(() => {
    setScrollLocked(open)
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const t = window.setTimeout(() => phoneRef.current?.focus({ preventScroll: true }), 350)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '').slice(-10)
    if (!isValidIndianMobile(digits)) {
      setError('Enter a valid 10-digit mobile number')
      phoneRef.current?.focus()
      return
    }
    setError('')
    const message = [
      'Hi The Fit Garage, I want to claim my FREE TRIAL.',
      `Name: ${name.trim() || '-'}`,
      `Phone: +91 ${digits}`,
      `Goal: ${goal}`,
      `Preferred time: ${slot}`,
    ].join('\n')
    try {
      localStorage.setItem(LEAD_STORAGE_KEY, '1')
    } catch {}
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setDone(true)
  }

  if (!open) return null

  return (
    <div className="lead-backdrop fixed inset-0 z-[90] flex items-end justify-center bg-background/80 backdrop-blur-md sm:items-center sm:p-6" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="lead-panel relative grid w-full max-w-3xl overflow-hidden rounded-t-xl border border-border bg-card sm:rounded-lg md:grid-cols-5"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center rounded-full bg-background/70 text-foreground transition-colors hover:bg-background"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="relative hidden overflow-hidden md:col-span-2 md:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/real/coach-trapbar.png" alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
          <div className="absolute inset-x-6 bottom-6 flex flex-col gap-1">
            <span className="font-display text-5xl leading-none text-foreground">{site.rating}</span>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{site.reviewCount} Google reviews</span>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-8 md:col-span-3">
          {done ? (
            <div className="flex flex-col gap-6 py-4">
              <div className="ticket relative flex flex-col gap-4 rounded-md border border-primary/60 bg-background p-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                    <Ticket className="size-4" aria-hidden="true" /> Trial pass
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Valid 7 days</span>
                </div>
                <p id={titleId} className="font-display text-4xl uppercase leading-none text-foreground">
                  You&apos;re on the list{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Send the WhatsApp message that just opened and our coach will confirm your slot. Bring water, a towel and
                  clean shoes.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappLink('Hi The Fit Garage, I want to claim my FREE TRIAL.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-primary text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> Open WhatsApp
                </a>
                <a
                  href={site.phoneHref}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-sm border border-border text-sm font-semibold uppercase tracking-[0.14em] text-foreground"
                >
                  <Phone className="size-4" aria-hidden="true" /> Call us
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3 pr-8">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  <span className="relative flex size-2">
                    <span className="pulse-ring absolute inset-0 rounded-full bg-primary" />
                    <span className="relative size-2 rounded-full bg-primary" />
                  </span>
                  Limited trial slots this week
                </span>
                <h2 id={titleId} className="text-balance font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl">
                  Your first session is <span className="text-primary">on us.</span>
                </h2>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  {['Full floor access for a day', 'Goal consult with a coach', 'No joining fee pressure'].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <Check className="size-4 text-primary" aria-hidden="true" /> {t}
                    </li>
                  ))}
                </ul>
              </div>

              <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="lead-phone" className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                    Mobile number
                  </label>
                  <div
                    className={cn(
                      'flex h-14 items-center overflow-hidden rounded-sm border bg-background transition-colors focus-within:border-primary',
                      error ? 'border-primary' : 'border-border',
                    )}
                  >
                    <span className="flex h-full items-center border-r border-border px-4 text-sm text-muted-foreground">+91</span>
                    <input
                      ref={phoneRef}
                      id="lead-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={14}
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, ''))}
                      aria-invalid={!!error}
                      aria-describedby={error ? errorId : undefined}
                      required
                      className="h-full flex-1 bg-transparent px-4 text-lg tracking-wider text-foreground outline-none placeholder:text-muted-foreground/60"
                    />
                  </div>
                  {error && (
                    <p id={errorId} role="alert" className="text-sm text-primary">
                      {error}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="lead-name" className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                    Name <span className="font-normal normal-case tracking-normal text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    autoComplete="given-name"
                    maxLength={40}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 rounded-sm border border-border bg-background px-4 text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>

                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Your goal</legend>
                  <div className="flex flex-wrap gap-2">
                    {goals.map((g) => (
                      <button
                        key={g}
                        type="button"
                        aria-pressed={goal === g}
                        onClick={() => setGoal(g)}
                        className={cn(
                          'h-10 rounded-full border px-4 text-sm transition-colors',
                          goal === g ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground hover:text-foreground',
                        )}
                      >
                        {g}
                      </button>
                    ))}
                    <span className="mx-1 w-px self-stretch bg-border" aria-hidden="true" />
                    {slots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={slot === s}
                        onClick={() => setSlot(s)}
                        className={cn(
                          'h-10 rounded-full border px-4 text-sm transition-colors',
                          slot === s ? 'border-foreground text-foreground' : 'border-border text-muted-foreground hover:text-foreground',
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <button
                  type="submit"
                  className="btn-glow group mt-2 flex h-14 items-center justify-center gap-3 rounded-sm bg-primary text-sm font-semibold uppercase tracking-[0.16em] text-primary-foreground"
                >
                  Claim my free trial
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5" aria-hidden="true" /> We only use your number to confirm your slot. No spam.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function StickyTrialBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-background/90 p-3 backdrop-blur-md transition-transform duration-500 ease-[var(--ease-out-expo)] md:hidden',
        visible ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <button
        type="button"
        onClick={() => openLead('sticky')}
        className="btn-glow flex h-12 flex-1 items-center justify-center rounded-sm bg-primary text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground"
      >
        Claim free trial
      </button>
      <a
        href={whatsappLink('Hi The Fit Garage, I have a question.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex size-12 items-center justify-center rounded-sm border border-border text-foreground"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
      </a>
      <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`} className="flex size-12 items-center justify-center rounded-sm border border-border text-foreground">
        <Phone className="size-5" aria-hidden="true" />
      </a>
    </div>
  )
}
