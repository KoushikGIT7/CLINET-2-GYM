'use client'

import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Spotlight } from './fx'
import { DisplayHeading, Eyebrow } from './section-heading'

const goals = [
  {
    id: 'fat',
    label: 'Lose fat',
    headline: 'Burn fat, keep the muscle.',
    steps: ['Body measurements on day one', 'Three to four lifting days a week', 'Short conditioning finishers', 'Simple eating targets you can follow'],
    program: 'Fat loss',
  },
  {
    id: 'muscle',
    label: 'Build muscle',
    headline: 'Add size the right way.',
    steps: ['A split built around your schedule', 'Progressive volume every block', 'Form checks on every new lift', 'Protein and recovery basics'],
    program: 'Muscle building',
  },
  {
    id: 'strength',
    label: 'Get strong',
    headline: 'Move more weight. Safely.',
    steps: ['Learn squat, bench and deadlift', 'Linear progression from your level', 'Accessory work for weak points', 'Regular strength check-ins'],
    program: 'Strength training',
  },
  {
    id: 'start',
    label: 'Just starting',
    headline: 'First time in a gym? Good.',
    steps: ['A free trial session to look around', 'A coach shows you every machine', 'A beginner plan with no guesswork', 'No pressure, no judgement'],
    program: 'Beginner plan',
  },
] as const

export function GoalFinder() {
  const [active, setActive] = useState(0)
  const goal = goals[active]

  return (
    <section aria-labelledby="goal-heading" className="overflow-x-clip border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6">
          <Eyebrow>Your starting point</Eyebrow>
          <div id="goal-heading">
            <DisplayHeading lines={['What brings', 'you here?']} />
          </div>
        </div>

        <div role="tablist" aria-label="Choose your goal" className="mt-12 flex flex-wrap gap-3">
          {goals.map((g, i) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              id={`goal-tab-${g.id}`}
              aria-selected={i === active}
              aria-controls="goal-panel"
              onClick={() => setActive(i)}
              className={cn(
                'h-12 rounded-full border px-6 text-sm font-semibold uppercase tracking-[0.14em] transition-[background-color,color,border-color,box-shadow,transform] duration-500 active:scale-95',
                i === active
                  ? 'btn-glow -translate-y-0.5 border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:-translate-y-0.5 hover:border-foreground hover:text-foreground',
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <Spotlight className="mt-10 rounded-sm">
          <div
            id="goal-panel"
            role="tabpanel"
            aria-labelledby={`goal-tab-${goal.id}`}
            key={goal.id}
            className="panel-in grid gap-8 rounded-sm border border-border bg-card p-5 sm:gap-10 sm:p-8 md:grid-cols-12 md:p-12"
          >
            <div className="flex min-w-0 flex-col gap-4 sm:gap-6 md:col-span-5">
              <p className="font-display text-3xl uppercase leading-none text-foreground text-balance sm:text-4xl md:text-5xl">
                {goal.headline}
              </p>
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                Suggested: <span className="text-primary">{goal.program}</span>
              </p>
            </div>
            <ol className="flex min-w-0 flex-col md:col-span-7">
              {goal.steps.map((step, i) => (
                <li
                  key={step}
                  className="panel-in flex items-center gap-5 border-b border-border py-4 transition-transform duration-300 ease-[var(--ease-out-expo)] hover:translate-x-1.5 last:border-b-0"
                  style={{ animationDelay: `${120 + i * 70}ms` }}
                >
                  <span className="font-display text-lg text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-lg text-foreground">{step}</span>
                </li>
              ))}
            </ol>
            <a
              href={whatsappLink(`Hi The Fit Garage, my goal is to ${goal.label.toLowerCase()}. Can you suggest a plan?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow group inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-primary px-8 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:-translate-y-0.5 md:col-span-12 md:justify-self-start"
            >
              Get this plan on WhatsApp
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </a>
          </div>
        </Spotlight>
      </div>
    </section>
  )
}
