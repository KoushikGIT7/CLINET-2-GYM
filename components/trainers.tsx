'use client'

import Image from 'next/image'
import { ArrowUpRight, Award, Clock, Ticket } from 'lucide-react'
import { useState } from 'react'
import { openLead } from '@/lib/lead'
import { trainers, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Spotlight } from './fx'
import { DisplayHeading, Eyebrow } from './section-heading'

const filters = ['All', 'Strength', 'Fat loss', 'Hypertrophy'] as const

export function Trainers() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [selected, setSelected] = useState<string | null>(null)

  const visible = filter === 'All' ? trainers : trainers.filter((t) => t.category === filter)

  return (
    <section id="trainers" className="relative overflow-hidden border-t border-border bg-card py-28 md:py-40">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow>Meet the coaches</Eyebrow>
            <DisplayHeading lines={['Real coaches.', <span key="t" className="text-primary">On the floor.</span>]} />
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <p data-reveal="" className="max-w-sm text-pretty leading-relaxed text-muted-foreground md:text-right">
              Pick a coach who matches your goal. Every trainer works directly on the floor &mdash; no clipboard
              guessing.
            </p>
            <div role="tablist" aria-label="Filter trainers by specialty" className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const on = filter === f
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(f)}
                    className={cn(
                      'h-9 rounded-full border px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-[background-color,color,border-color,transform] duration-300 active:scale-95',
                      on
                        ? 'btn-glow border-primary bg-primary text-primary-foreground'
                        : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground',
                    )}
                  >
                    {f}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {visible.map((trainer, i) => {
            const isExpanded = selected === trainer.name
            return (
              <Spotlight key={trainer.name} tilt className="rounded-md">
                <article
                  data-reveal=""
                  data-reveal-dir="scale"
                  style={{ '--reveal-delay': `${i * 100}ms` } as React.CSSProperties}
                  className={cn(
                    'group flex h-full flex-col overflow-hidden rounded-md border bg-background transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)]',
                    isExpanded ? 'ring-glow border-primary' : 'border-border hover:-translate-y-1 hover:border-muted-foreground',
                  )}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-card">
                    <Image
                      src={trainer.src}
                      alt={trainer.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-top transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

                    <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground backdrop-blur-md">
                        <Award className="size-3.5 text-primary" aria-hidden="true" />
                        {trainer.experience}
                      </span>
                      <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-foreground">
                        {trainer.category}
                      </span>
                    </div>

                    <div className="absolute inset-x-5 bottom-5 flex flex-col gap-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{trainer.role}</p>
                      <h3 className="font-display text-4xl uppercase leading-none text-foreground">{trainer.name}</h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div className="flex flex-col gap-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">{trainer.bio}</p>

                      <div className="flex flex-wrap gap-1.5">
                        {trainer.specialties.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-sm border border-border bg-card px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-foreground"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelected(isExpanded ? null : trainer.name)}
                        aria-expanded={isExpanded}
                        className="flex items-center justify-between border-t border-border pt-3 text-left text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span className="flex items-center gap-2">
                          <Clock className="size-3.5 text-primary" aria-hidden="true" />
                          {trainer.availability}
                        </span>
                        <span className="font-semibold text-primary">{isExpanded ? 'Selected' : 'Select coach'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <a
                        href={whatsappLink(
                          `Hi The Fit Garage, I'd like to train with ${trainer.name} (${trainer.role}). Can you share available slots?`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glow group/btn inline-flex h-11 items-center justify-center gap-1.5 rounded-sm bg-primary px-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground"
                      >
                        Train with me
                        <ArrowUpRight
                          className="size-3.5 transition-transform duration-300 group-hover/btn:rotate-45"
                          aria-hidden="true"
                        />
                      </a>
                      <button
                        type="button"
                        onClick={() => openLead(`trainer-${trainer.name.toLowerCase().replace(/\s+/g, '-')}`)}
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-border px-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <Ticket className="size-3.5" aria-hidden="true" />
                        Free trial
                      </button>
                    </div>
                  </div>
                </article>
              </Spotlight>
            )
          })}
        </div>
      </div>
    </section>
  )
}
