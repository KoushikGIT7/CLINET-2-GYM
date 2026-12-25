import Image from 'next/image'
import { DisplayHeading, Eyebrow } from './section-heading'

const steps = [
  { when: 'Day 1', title: 'Walk in. Get assessed.', copy: 'We talk goals, check how you move and take starting measurements.' },
  { when: 'Weeks 1–4', title: 'Learn the lifts.', copy: 'A coach teaches technique on every exercise before the weight goes up.' },
  { when: 'Weeks 5–8', title: 'Build the habit.', copy: 'Volume climbs, sessions get sharper, and the gym starts to feel like yours.' },
  { when: 'Week 12', title: 'Measure the change.', copy: 'Re-test strength and measurements, then plan the next block.' },
] as const

export function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden border-t border-border bg-card py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28">
            <Eyebrow>Coaching</Eyebrow>
            <DisplayHeading lines={['Your first', <span key="n" className="text-primary">90 days.</span>]} />
            <p data-reveal="" className="max-w-sm leading-relaxed text-muted-foreground">
              Transformations aren&apos;t luck. They&apos;re a plan, followed. Here&apos;s how a coach on our floor
              takes you from day one to visible change.
            </p>
            <div
              data-reveal-curtain=""
              className="curtain grain relative mt-4 aspect-[4/5] max-w-sm overflow-hidden rounded-sm"
            >
              <Image
                src="/images/coaching.jpg"
                alt="A coach guiding a member through a lift"
                fill
                sizes="(min-width: 1024px) 28vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ol className="relative flex flex-col lg:col-span-7">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[0.4375rem] w-px bg-border" />
          {steps.map((s, i) => (
            <li
              key={s.when}
              data-reveal=""
              style={{ '--reveal-delay': `${i * 100}ms` } as React.CSSProperties}
              className="relative flex gap-5 pb-14 last:pb-0 sm:gap-8 sm:pb-16"
            >
              <span aria-hidden="true" className="relative mt-2 flex size-4 shrink-0 items-center justify-center">
                <span className="pulse-ring absolute inset-0 rounded-full bg-primary" />
                <span className="ring-glow relative size-3.5 rounded-full border-2 border-card bg-primary" />
              </span>
              <div className="flex min-w-0 flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">{s.when}</p>
                <h3 className="font-display text-3xl uppercase leading-none text-foreground sm:text-4xl md:text-6xl">{s.title}</h3>
                <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">{s.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
