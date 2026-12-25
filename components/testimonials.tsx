'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { useState } from 'react'
import { testimonials } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Spotlight } from './fx'
import { DisplayHeading, Eyebrow } from './section-heading'

export function Testimonials() {
  const [active, setActive] = useState(0)
  const featured = testimonials[active]

  const step = (dir: -1 | 1) => {
    setActive((prev) => (prev + dir + testimonials.length) % testimonials.length)
  }

  return (
    <section aria-labelledby="testimonials-heading" className="overflow-x-clip border-t border-border bg-card py-24 md:py-40">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:gap-14 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow>What our members say</Eyebrow>
            <h2 id="testimonials-heading" className="sr-only">
              Member testimonials
            </h2>
            <DisplayHeading lines={['Heard on', 'the floor.']} />
          </div>

          <div data-reveal="" className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-[border-color,transform] duration-300 hover:-translate-x-0.5 hover:border-primary active:scale-95"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <span className="min-w-12 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-[border-color,transform] duration-300 hover:translate-x-0.5 hover:border-primary active:scale-95"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          <Spotlight tilt className="min-w-0 rounded-md lg:col-span-3">
            <figure
              data-reveal=""
              data-reveal-dir="left"
              className="flex h-full flex-col justify-between gap-8 rounded-md border border-border bg-background p-6 transition-colors duration-500 hover:border-primary/50 sm:gap-10 sm:p-8 md:p-12"
            >
              <Quote className="size-8 text-primary sm:size-10" aria-hidden="true" />
              <blockquote
                key={featured.name}
                className="panel-in text-pretty font-display text-2xl uppercase leading-[1.08] text-foreground sm:text-3xl md:text-5xl"
              >
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption key={`${featured.name}-cap`} className="panel-in flex items-center gap-4">
                <Image
                  src={featured.photo}
                  alt=""
                  width={64}
                  height={64}
                  className="size-16 rounded-full object-cover ring-2 ring-primary"
                />
                <div className="flex flex-col">
                  <span className="font-semibold text-foreground">{featured.name}</span>
                  <span className="text-sm text-muted-foreground">{featured.tag}</span>
                </div>
                <span className="ml-auto flex" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" aria-hidden="true" />
                  ))}
                </span>
              </figcaption>
            </figure>
          </Spotlight>

          <div className="flex flex-col gap-4 lg:col-span-2" role="tablist" aria-label="Select member story">
            {testimonials.map((t, i) => {
              const isSelected = i === active
              return (
                <Spotlight key={t.name} tilt className="flex-1 rounded-md">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActive(i)}
                    data-reveal=""
                    data-reveal-dir="right"
                    style={{ '--reveal-delay': `${(i + 1) * 90}ms` } as React.CSSProperties}
                    className={cn(
                      'group flex h-full w-full flex-col justify-between gap-4 rounded-md border bg-background p-6 text-left transition-[border-color,transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] active:scale-[0.99]',
                      isSelected
                        ? 'ring-glow -translate-y-0.5 border-primary'
                        : 'border-border hover:-translate-y-0.5 hover:border-muted-foreground',
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="flex" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                        ))}
                      </span>
                      <span
                        className={cn(
                          'text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors',
                          isSelected ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground',
                        )}
                      >
                        {isSelected ? 'Reading' : 'Read'}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-pretty text-base leading-relaxed text-foreground">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <Image src={t.photo} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-foreground">{t.name}</span>
                        <span className="text-xs text-muted-foreground">{t.tag}</span>
                      </div>
                    </div>
                  </button>
                </Spotlight>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
