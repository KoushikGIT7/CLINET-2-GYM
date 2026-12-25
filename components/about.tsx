import Image from 'next/image'
import { site } from '@/lib/site'
import { CountUp } from './fx'
import { DisplayHeading, Eyebrow } from './section-heading'

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-8 lg:col-span-5 lg:pt-10">
          <Eyebrow>The garage</Eyebrow>
          <DisplayHeading lines={['Not a', 'franchise.', <span key="g" className="text-primary">A garage.</span>]} />
          <div data-reveal="" data-reveal-dir="left" className="flex max-w-md flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Climb the stairs above FirstCry in Bresthwarpet and the street noise drops away. What&apos;s left is
              rubber flooring, loaded racks and people who came here to work.
            </p>
            <p>
              We kept it honest: serious equipment, coaches who know your name, and a floor where the beginner and the
              regular lift side by side.
            </p>
          </div>

          <dl data-reveal="" data-reveal-dir="scale" className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border">
            <div className="flex flex-col gap-1 bg-background p-6 transition-colors duration-300 hover:bg-card">
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Google rating</dt>
              <dd className="font-display text-5xl text-foreground">
                <CountUp to={site.rating} decimals={1} />
              </dd>
            </div>
            <div className="flex flex-col gap-1 bg-background p-6 transition-colors duration-300 hover:bg-card">
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Member reviews</dt>
              <dd className="font-display text-5xl text-foreground">
                <CountUp to={site.reviewCount} />
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-7">
          <div className="grid grid-cols-12 gap-4">
            <div
              data-scroll-shift=""
              className="scroll-drift-y col-span-8"
            >
              <div
                data-reveal-curtain=""
                className="curtain relative aspect-[3/4] overflow-hidden rounded-sm"
              >
                <Image
                  src="/images/real/floor-bright.png"
                  alt="Benches, barbells, bumper plates and dumbbell racks on the strength floor"
                  fill
                  sizes="(min-width: 1024px) 40vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] hover:scale-105"
                />
              </div>
            </div>
            <div data-scroll-shift="" className="scroll-drift-y-slow col-span-4 flex flex-col justify-end gap-4">
              <div
                data-reveal-curtain=""
                style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
                className="curtain relative aspect-[3/4] overflow-hidden rounded-sm"
              >
                <Image
                  src="/images/floor.jpg"
                  alt="Racks and benches across the strength floor"
                  fill
                  sizes="(min-width: 1024px) 20vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] hover:scale-105"
                />
              </div>
              <p data-reveal="" data-reveal-dir="right" className="text-sm leading-relaxed text-muted-foreground">
                {site.address.line1}
                <br />
                {site.address.line2}
              </p>
            </div>
          </div>
          <p
            aria-hidden="true"
            data-scroll-shift=""
            className="text-outline scroll-drift-x pointer-events-none absolute -bottom-10 -left-4 font-display text-[clamp(5rem,14vw,12rem)] uppercase leading-none opacity-40 select-none"
          >
            Raichur
          </p>
        </div>
      </div>
    </section>
  )
}
