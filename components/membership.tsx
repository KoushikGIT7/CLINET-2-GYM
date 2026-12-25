'use client'

import { ArrowUpRight, Check, Ticket } from 'lucide-react'
import { useState } from 'react'
import { openLead } from '@/lib/lead'
import { site, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Spotlight } from './fx'
import { DisplayHeading, Eyebrow } from './section-heading'

const plans = [
  { months: 1, label: 'Monthly', note: 'Try the rhythm', price: 1500 },
  { months: 3, label: 'Quarterly', note: 'See real change', price: 3999 },
  { months: 6, label: 'Half-yearly', note: 'Build the habit', price: 6999 },
  { months: 12, label: 'Annual', note: 'Best value', price: 11999, featured: true },
] as const

const PT_MONTHLY_PRICE = 2500

const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

const included = ['Full access to the training floor', 'Floor guidance from our coaches', 'Free trial session before you join']

export function Membership() {
  const [plan, setPlan] = useState(3)
  const [pt, setPt] = useState(false)
  const chosen = plans[plan]
  const totalPrice = chosen.price + (pt ? PT_MONTHLY_PRICE * chosen.months : 0)

  const message = `Hi The Fit Garage, I'd like to buy the ${chosen.label} (${chosen.months} month${chosen.months > 1 ? 's' : ''}) membership${
    pt ? ' with Personal Training' : ''
  } (${formatINR(totalPrice)}). Please share payment details to get started.`

  return (
    <section id="membership" className="relative overflow-x-clip border-t border-border py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow>Membership</Eyebrow>
            <DisplayHeading lines={['Build your', 'membership.']} />
          </div>
          <p data-reveal="" className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Pick your plan and buy directly via WhatsApp, or grab a free trial pass first to test the floor before
            committing.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" role="radiogroup" aria-label="Membership duration">
          {plans.map((p, i) => {
            const on = i === plan
            const perMonth = Math.round(p.price / p.months)
            return (
              <Spotlight key={p.label} tilt className="rounded-sm">
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setPlan(i)}
                  data-reveal=""
                  data-reveal-dir="scale"
                  style={{ '--reveal-delay': `${i * 75}ms` } as React.CSSProperties}
                  className={cn(
                    'flex h-full w-full flex-col justify-between gap-8 rounded-sm border p-7 text-left transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] active:scale-[0.985]',
                    on ? 'ring-glow -translate-y-1 border-primary' : 'border-border hover:-translate-y-0.5 hover:border-muted-foreground',
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{p.note}</span>
                    {'featured' in p && (
                      <span className="rounded-full bg-primary px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-primary-foreground">
                        Popular
                      </span>
                    )}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-7xl leading-none text-foreground">{p.months}</span>
                    <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                      month{p.months > 1 ? 's' : ''} &middot; {p.label}
                    </span>
                  </span>
                  <span className="flex items-end justify-between border-t border-border pt-5">
                    <span className="flex flex-col gap-0.5">
                      <span className="font-display text-3xl leading-none text-foreground">{formatINR(p.price)}</span>
                      <span className="text-xs text-muted-foreground">
                        {p.months > 1 ? `${formatINR(perMonth)} / mo` : 'Per month'}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex size-6 items-center justify-center rounded-full border transition-colors duration-300',
                        on ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
                      )}
                    >
                      {on && <Check className="size-3.5" />}
                    </span>
                  </span>
                </button>
              </Spotlight>
            )
          })}
        </div>

        <div data-reveal="" className="mt-4 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-6 bg-card p-5 sm:p-8 md:col-span-7 md:p-10">
            <label className="flex cursor-pointer items-center justify-between gap-6">
              <span className="flex flex-col gap-1">
                <span className="flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-2xl uppercase text-foreground">Add personal training</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    +{formatINR(PT_MONTHLY_PRICE)} / mo
                  </span>
                </span>
                <span className="text-sm text-muted-foreground">A dedicated coach planning and watching every session.</span>
              </span>
              <span className="relative inline-flex shrink-0">
                <input type="checkbox" checked={pt} onChange={(e) => setPt(e.target.checked)} className="peer sr-only" />
                <span className="h-7 w-12 rounded-full border border-border bg-background transition-colors duration-300 peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring" />
                <span className="absolute top-1 left-1 size-5 rounded-full bg-foreground transition-transform duration-500 ease-[var(--ease-out-expo)] peer-checked:translate-x-5" />
              </span>
            </label>
            <ul className="flex flex-col gap-3 border-t border-border pt-6">
              {[...included, ...(pt ? ['Personal coach & tailored program'] : [])].map((item) => (
                <li key={item} className="panel-in flex items-center gap-3 text-foreground">
                  <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-8 bg-background p-5 sm:p-8 md:col-span-5 md:p-10">
            <div className="flex flex-col gap-3" aria-live="polite">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Your selection</p>
              <div key={`${plan}-${pt}`} className="panel-in flex items-baseline justify-between gap-4">
                <p className="font-display text-3xl uppercase leading-tight text-foreground sm:text-4xl">
                  {chosen.label}
                  {pt && <span className="text-primary"> + PT</span>}
                </p>
                <p className="font-display text-3xl leading-none text-primary sm:text-4xl">{formatINR(totalPrice)}</p>
              </div>
              <p className="text-xs text-muted-foreground">
                {chosen.months} month{chosen.months > 1 ? 's' : ''} full floor access
                {pt ? ` + ${chosen.months} mo personal training` : ''}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow group inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-primary px-6 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:-translate-y-0.5"
              >
                Pay now
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => openLead('membership-trial')}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-border text-sm font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Ticket className="size-4" aria-hidden="true" />
                Get free trial pass
              </button>
              <a
                href={site.phoneHref}
                className="inline-flex h-10 items-center justify-center text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Or call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
