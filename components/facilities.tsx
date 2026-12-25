'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { DisplayHeading, Eyebrow } from './section-heading'

const zones = [
  {
    name: 'Dumbbell wall',
    copy: 'A full rack of rubber dumbbells from light to heavy, so progression never waits for a free pair.',
    img: '/images/real/mural-split.png',
    alt: 'The dumbbell wall in front of the lightning mural and cage',
  },
  {
    name: 'Racks & benches',
    copy: 'Power racks, adjustable benches and loaded bars for squats, presses and every variation in between.',
    img: '/images/hero.jpg',
    alt: 'Power racks with red adjustable benches',
  },
  {
    name: 'Machine line',
    copy: 'Selectorised machines to isolate, finish and train safely around injuries without a spotter.',
    img: '/images/floor.jpg',
    alt: 'Strength machines on the gym floor',
  },
  {
    name: 'Barbell floor',
    copy: 'Room to pull. Rubber flooring built to take a deadlift and a dropped plate.',
    img: '/images/deadlift.jpg',
    alt: 'A lifter setting up a heavy deadlift',
  },
] as const

export function Facilities() {
  const [active, setActive] = useState(0)

  return (
    <section id="facilities" className="relative overflow-x-clip border-t border-border bg-card py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow>The floor</Eyebrow>
            <DisplayHeading lines={['Every tool.', 'No waiting.']} />
          </div>
          <p data-reveal="" className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Hover or tap a zone to step inside. Everything you need to train properly is on one floor.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <ul className="flex min-w-0 flex-col lg:col-span-5" role="tablist" aria-label="Gym zones" aria-orientation="vertical">
            {zones.map((zone, i) => {
              const on = i === active
              return (
                <li key={zone.name} className="border-b border-border first:border-t">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="zone-panel"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group flex w-full flex-col gap-3 py-6 text-left md:py-7"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          'font-display text-2xl uppercase tracking-wide transition-[color,transform] duration-500 ease-[var(--ease-out-expo)] sm:text-3xl md:text-4xl',
                          on ? 'translate-x-2 text-foreground sm:translate-x-3' : 'text-muted-foreground group-hover:text-foreground',
                        )}
                      >
                        {zone.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'h-px bg-primary transition-[width] duration-700 ease-[var(--ease-out-expo)]',
                          on ? 'ring-glow w-16' : 'w-0',
                        )}
                      />
                    </span>
                    <span
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-out-expo)]',
                        on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <span className="overflow-hidden pl-3 leading-relaxed text-muted-foreground">{zone.copy}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div
            id="zone-panel"
            role="tabpanel"
            className="grain relative aspect-[4/3] overflow-hidden rounded-sm lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]"
          >
            {zones.map((zone, i) => (
              <Image
                key={zone.img}
                src={zone.img}
                alt={zone.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className={cn(
                  'object-cover transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-out-expo)]',
                  i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0',
                )}
                aria-hidden={i !== active}
              />
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
            <div
              key={active}
              className="panel-in pointer-events-none absolute bottom-5 left-5 flex items-center gap-3 rounded-sm border border-border/80 bg-background/80 px-4 py-2.5 backdrop-blur-md"
            >
              <span className="font-mono text-xs font-semibold text-primary">
                {String(active + 1).padStart(2, '0')} / {String(zones.length).padStart(2, '0')}
              </span>
              <span className="h-3 w-px bg-border" aria-hidden="true" />
              <span className="font-display text-lg uppercase tracking-wider text-foreground">
                {zones[active].name}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
