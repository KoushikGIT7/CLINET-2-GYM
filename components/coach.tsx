import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { LeadButton } from './lead-capture'
import { DisplayHeading, Eyebrow } from './section-heading'

const points = [
  'Form checked on every working set',
  'A plan written for your goal, not copied off the internet',
  'Diet guidance that works with home food',
  'Progress check-ins every four weeks',
]

export function Coach() {
  return (
    <section id="coaching" className="relative overflow-hidden border-t border-border py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-2">
        <div className="relative order-2 mb-10 lg:order-1 lg:mb-0">
          <div data-reveal-curtain="" className="curtain relative aspect-[623/800] w-[82%] overflow-hidden rounded-md">
            <Image
              src="/images/real/coach-session.png"
              alt="A coach giving a member a thumbs up between sets on the bench"
              fill
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="object-cover"
            />
          </div>
          <div
            data-reveal-curtain=""
            style={{ '--reveal-delay': '250ms' } as React.CSSProperties}
            className="curtain absolute right-0 -bottom-10 aspect-[398/800] w-[38%] overflow-hidden rounded-md border-4 border-background shadow-2xl"
          >
            <Image src="/images/real/boxing-bag.png" alt="The Power Life heavy bag in the boxing corner" fill sizes="20vw" className="object-cover" />
          </div>
          <div data-reveal="" className="absolute top-6 left-2 rounded-sm bg-primary px-4 py-3 text-primary-foreground shadow-[0_0_40px_var(--primary)] sm:-left-2 md:-left-6">
            <span className="block font-display text-3xl leading-none">1 : 1</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Coaching</span>
          </div>
        </div>

        <div className="order-1 flex flex-col gap-8 lg:order-2">
          <Eyebrow>Coaching</Eyebrow>
          <DisplayHeading lines={['Coached,', <span key="c" className="text-primary">not counted.</span>]} />
          <p data-reveal="" className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Big chains count heads. We learn your name, your injuries and your excuses &mdash; then coach you past all
            three.
          </p>
          <ul className="flex flex-col">
            {points.map((p, i) => (
              <li
                key={p}
                data-reveal=""
                style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}
                className="flex items-center gap-4 border-b border-border py-4 text-foreground"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div data-reveal="">
            <LeadButton
              source="coach"
              className="btn-glow group inline-flex h-14 items-center gap-3 rounded-sm bg-primary px-8 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground"
            >
              Book a session with a coach
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </LeadButton>
          </div>
        </div>
      </div>
    </section>
  )
}
