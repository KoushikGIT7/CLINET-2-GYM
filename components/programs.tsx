import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { whatsappLink } from '@/lib/site'
import { Spotlight } from './fx'
import { DisplayHeading, Eyebrow } from './section-heading'

const programs = [
  {
    name: 'Strength training',
    copy: 'Squat, bench, deadlift and press. Learn the big lifts with proper form, then add weight week after week.',
    tag: 'Get strong',
  },
  {
    name: 'Fat loss',
    copy: 'Lifting plus conditioning and simple food guidance — so you lose fat and keep the muscle you worked for.',
    tag: 'Lean out',
  },
  {
    name: 'Muscle building',
    copy: 'Structured hypertrophy splits with enough volume to grow and enough rest to recover.',
    tag: 'Build size',
  },
  {
    name: 'Personal training',
    copy: 'One coach, your goal, your schedule. Every session planned, every rep watched.',
    tag: '1-on-1',
  },
] as const

export function Programs() {
  return (
    <section id="programs" className="relative">
      <div className="relative h-[70svh] min-h-[28rem] overflow-hidden">
        <Image
          src="/images/chalk.jpg"
          alt="Chalked hands gripping a barbell"
          fill
          sizes="100vw"
          className="parallax object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end gap-6 px-5 pb-16 md:px-8">
          <Eyebrow>Programs</Eyebrow>
          <DisplayHeading lines={['Pick a goal.', <span key="w">We&apos;ll write the plan.</span>]} />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2">
          {programs.map((p, i) => (
            <Spotlight key={p.name} tilt className="bg-background">
              <article
                data-reveal=""
                data-reveal-dir={i % 2 === 0 ? 'left' : 'right'}
                style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}
                className="group/card flex h-full flex-col gap-6 p-8 transition-transform duration-500 ease-[var(--ease-out-expo)] md:p-12"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary transition-transform duration-500 group-hover/card:translate-x-1">
                  {p.tag}
                </p>
                <h3 className="font-display text-4xl uppercase leading-none text-foreground transition-transform duration-500 group-hover/card:translate-x-1 md:text-5xl">
                  {p.name}
                </h3>
                <p className="max-w-md leading-relaxed text-muted-foreground">{p.copy}</p>
                <a
                  href={whatsappLink(`Hi The Fit Garage, I'd like to know more about ${p.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-auto inline-flex items-center gap-2 self-start text-sm font-semibold uppercase tracking-[0.14em] text-foreground"
                >
                  Ask about this
                  <ArrowUpRight
                    className="size-4 text-primary transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens WhatsApp)</span>
                </a>
              </article>
            </Spotlight>
          ))}
        </div>
      </div>
    </section>
  )
}
