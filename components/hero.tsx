import Image from 'next/image'
import { ArrowRight, Star } from 'lucide-react'
import { site } from '@/lib/site'
import { LeadButton } from './lead-capture'

const taglines = ['Lose the belly.', 'Build the frame.', 'Lift heavier.', 'Own the mirror.']

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
        <Image
          src="/images/hero.jpg"
          alt="Power racks, barbells, dumbbells and red benches across the training floor"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="hero-image object-cover"
        />
        <div className="absolute inset-0 bg-background/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        <div className="grain absolute inset-0" aria-hidden="true" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-24 md:px-8 md:pb-16">
        <p className="hero-fade mb-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground" style={{ '--d': '0.1s' } as React.CSSProperties}>
          <span className="flex items-center gap-2 text-foreground">
            <span className="relative flex size-2">
              <span className="pulse-ring absolute inset-0 rounded-full bg-primary" />
              <span className="relative size-2 rounded-full bg-primary" />
            </span>
            Floor open till {site.closingTime.replace(':00', '')}
          </span>
          <span className="h-px w-8 bg-border" />
          Bresthwarpet &middot; Raichur
        </p>

        <h1 className="font-display text-[clamp(3.5rem,12.5vw,11rem)] uppercase leading-[0.86] tracking-tight text-foreground">
          <span className="hero-line block overflow-hidden" style={{ '--d': '0.15s' } as React.CSSProperties}>
            <span>Built in</span>
          </span>
          <span className="hero-line block overflow-hidden" style={{ '--d': '0.28s' } as React.CSSProperties}>
            <span className="inline-flex items-baseline">
              the&nbsp;
              <span className="inline-flex items-baseline">
                <span className="animate-text-shimmer">garage.</span>
                <span
                  className="animate-cursor-blink ml-1.5 inline-block h-[0.82em] w-[3px] translate-y-[2px] rounded-xs bg-primary select-none sm:w-[4px] md:w-[5px]"
                  aria-hidden="true"
                />
              </span>
            </span>
          </span>
        </h1>

        <div className="hero-fade mt-6 flex items-center gap-4" style={{ '--d': '0.55s' } as React.CSSProperties}>
          <span className="h-px w-10 bg-primary" aria-hidden="true" />
          <p className="font-display text-2xl uppercase tracking-wide text-muted-foreground md:text-4xl">
            <span className="sr-only">{taglines.join(' ')}</span>
            <span aria-hidden="true" className="tagline-stack text-foreground">
              {taglines.map((t, i) => (
                <span key={t} className="tagline" style={{ animationDelay: `${i * 3}s` } as React.CSSProperties}>
                  {t}
                </span>
              ))}
            </span>
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="hero-fade max-w-md text-pretty text-lg leading-relaxed text-muted-foreground" style={{ '--d': '0.7s' } as React.CSSProperties}>
            Serious iron, a turf lane, a boxing corner and coaches who check every rep. Above FirstCry, Raichur.
          </p>

          <div className="hero-fade flex flex-col gap-5" style={{ '--d': '0.85s' } as React.CSSProperties}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <LeadButton
                source="hero"
                className="btn-glow group inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-primary px-8 text-base font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:-translate-y-0.5"
              >
                Claim free trial
                <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
              </LeadButton>
              <a
                href="#membership"
                className="inline-flex h-14 items-center justify-center rounded-sm border border-foreground/25 px-8 text-base font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur-sm transition-colors hover:border-foreground"
              >
                Join now
              </a>
            </div>
            <a href={site.reviewsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-foreground">
              <span className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-primary text-primary" />
                ))}
              </span>
              <span>
                <strong className="font-semibold">{site.rating}</strong>
                <span className="text-muted-foreground"> &middot; {site.reviewCount} Google reviews</span>
              </span>
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
