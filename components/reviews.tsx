import Image from 'next/image'
import { ArrowUpRight, Star } from 'lucide-react'
import { site } from '@/lib/site'
import { CountUp } from './fx'
import { Eyebrow } from './section-heading'

export function Reviews() {
  return (
    <section aria-labelledby="reviews-heading" className="grain relative isolate overflow-hidden py-32 md:py-48">
      <Image
        src="/images/conditioning.jpg"
        alt=""
        fill
        sizes="100vw"
        className="parallax -z-10 object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/70 to-background" />

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-5 text-center md:px-8">
        <Eyebrow>Word on the floor</Eyebrow>
        <h2 id="reviews-heading" className="sr-only">
          Google reviews
        </h2>
        <p
          data-reveal=""
          data-reveal-dir="scale"
          data-scroll-shift=""
          className="text-glow scroll-drift-y font-display text-[clamp(8rem,30vw,22rem)] leading-[0.8] text-foreground"
        >
          <CountUp to={site.rating} decimals={1} />
        </p>
        <div data-reveal="" className="flex items-center gap-2" aria-label={`${site.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-7 fill-primary text-primary drop-shadow-[0_0_12px_var(--primary)]" aria-hidden="true" />
          ))}
        </div>
        <p data-reveal="" className="max-w-xl text-pretty text-xl leading-relaxed text-muted-foreground">
          From <span className="text-foreground">{site.reviewCount} Google reviews</span> by people who train here.
          Don&apos;t take our word for it &mdash; read theirs.
        </p>
        <div data-reveal="" className="flex flex-col gap-3 sm:flex-row">
          <a
            href={site.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow group inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-primary px-8 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:-translate-y-0.5"
          >
            Read reviews on Google
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
