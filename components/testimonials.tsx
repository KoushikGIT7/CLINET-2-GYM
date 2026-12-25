import Image from 'next/image'
import { Quote, Star } from 'lucide-react'
import { testimonials } from '@/lib/site'
import { Spotlight } from './fx'
import { DisplayHeading, Eyebrow } from './section-heading'

export function Testimonials() {
  const [featured, ...rest] = testimonials
  return (
    <section aria-labelledby="testimonials-heading" className="border-t border-border bg-card py-28 md:py-40">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <div className="flex flex-col gap-6">
          <Eyebrow>What our members say</Eyebrow>
          <h2 id="testimonials-heading" className="sr-only">
            Member testimonials
          </h2>
          <DisplayHeading lines={['Heard on', 'the floor.']} />
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          <Spotlight className="lg:col-span-3">
            <figure data-reveal="" className="flex h-full flex-col justify-between gap-10 rounded-md border border-border bg-background p-8 md:p-12">
              <Quote className="size-10 text-primary" aria-hidden="true" />
              <blockquote className="text-pretty font-display text-3xl uppercase leading-[1.05] text-foreground md:text-5xl">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-4">
                <Image src={featured.photo} alt="" width={64} height={64} className="size-16 rounded-full object-cover ring-2 ring-primary" />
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

          <div className="flex flex-col gap-4 lg:col-span-2">
            {rest.map((t, i) => (
              <Spotlight key={t.name} className="flex-1">
                <figure
                  data-reveal=""
                  style={{ '--reveal-delay': `${(i + 1) * 120}ms` } as React.CSSProperties}
                  className="flex h-full flex-col justify-between gap-6 rounded-md border border-border bg-background p-7"
                >
                  <span className="flex" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                    ))}
                  </span>
                  <blockquote className="text-pretty text-lg leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="flex items-center gap-3">
                    <Image src={t.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-foreground">{t.name}</span>
                      <span className="text-xs text-muted-foreground">{t.tag}</span>
                    </div>
                  </figcaption>
                </figure>
              </Spotlight>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
