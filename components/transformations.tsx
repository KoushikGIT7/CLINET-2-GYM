'use client'

import Image from 'next/image'
import { ArrowRight, MoveHorizontal } from 'lucide-react'
import { useId, useState } from 'react'
import { transformations } from '@/lib/site'
import { LeadButton } from './lead-capture'
import { DisplayHeading, Eyebrow } from './section-heading'

function BeforeAfter({ item, delay }: { item: (typeof transformations)[number]; delay: number }) {
  const [pos, setPos] = useState(50)
  const id = useId()

  return (
    <figure data-reveal="" style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties} className="flex flex-col gap-5">
      <div className="ba group relative aspect-[3/4] select-none overflow-hidden rounded-md border border-border bg-card">
        <div className="absolute inset-0">
          <div className="absolute inset-y-0 left-0 w-[200%]">
            <Image src={item.src} alt={`${item.goal} before transformation`} fill sizes="(min-width: 768px) 55vw, 200vw" className="object-cover object-top" />
          </div>
        </div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <div className="absolute inset-y-0 -left-full w-[200%]">
            <Image src={item.src} alt={`${item.goal} after transformation`} fill sizes="(min-width: 768px) 55vw, 200vw" className="object-cover object-top" />
          </div>
        </div>

        <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-background/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground backdrop-blur">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground">
          After
        </span>

        <div className="pointer-events-none absolute inset-y-0 w-px bg-foreground shadow-[0_0_18px_var(--primary)]" style={{ left: `${pos}%` }}>
          <span className="ba-handle absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/30 bg-primary text-primary-foreground shadow-[0_0_30px_var(--primary)]">
            <MoveHorizontal className="size-5" aria-hidden="true" />
          </span>
        </div>

        <label htmlFor={id} className="sr-only">
          Compare before and after for {item.name}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="ba-range absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>

      <figcaption className="flex flex-col gap-2">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">{item.goal}</span>
            <span className="font-display text-2xl uppercase text-foreground">{item.name}</span>
            <span className="text-sm text-muted-foreground">
              {item.program} &middot; {item.weeks} weeks
            </span>
          </div>
          <span className="text-glow font-display text-4xl leading-none text-primary md:text-5xl">{item.result}</span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
      </figcaption>
    </figure>
  )
}

const members = [
  { src: '/images/real/member-abs.png', alt: 'A member flexing in the changing room mirror after training', label: 'Six-pack season' },
  { src: '/images/real/member-back.png', alt: 'A member showing his back development on the strength floor', label: 'Back day pays' },
]

export function Transformations() {
  return (
    <section id="results" className="relative overflow-hidden border-t border-border py-28 md:py-40">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow>Fat Loss · Fat to Fit · Muscle Gain</Eyebrow>
            <DisplayHeading lines={['Proof, not', <span key="p" className="text-primary">promises.</span>]} />
          </div>
          <p data-reveal="" className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Drag the slider across our Fat Loss, Fat to Fit, and Muscle Gain tracks to see what consistent training delivers.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3 md:gap-6">
          {transformations.map((t, i) => (
            <BeforeAfter key={t.src} item={t} delay={i * 120} />
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {members.map((m, i) => (
            <figure
              key={m.src}
              data-reveal-curtain=""
              style={{ '--reveal-delay': `${i * 120}ms` } as React.CSSProperties}
              className="curtain group relative aspect-[4/5] overflow-hidden rounded-md"
            >
              <Image src={m.src} alt={m.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-background/90 to-transparent p-5 pt-16">
                <span className="font-display text-xl uppercase text-foreground">{m.label}</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Member</span>
              </figcaption>
            </figure>
          ))}

          <div
            data-reveal=""
            style={{ '--reveal-delay': '240ms' } as React.CSSProperties}
            className="glow-card relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-md border border-dashed border-primary/50 bg-card p-7"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Next on this wall</span>
            <p className="font-display text-5xl uppercase leading-[0.92] text-foreground">
              Your
              <br />
              photo
              <br />
              <span className="text-primary">goes here.</span>
            </p>
            <LeadButton
              source="results"
              className="btn-glow group inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground"
            >
              Start free trial
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </LeadButton>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Results vary by individual, consistency and nutrition.</p>
      </div>
    </section>
  )
}
