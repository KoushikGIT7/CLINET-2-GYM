'use client'

import { useId, useState } from 'react'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { DisplayHeading, Eyebrow } from './section-heading'

const activity = [
  { label: 'Desk job', factor: 1.2 },
  { label: '1–3 days/wk', factor: 1.375 },
  { label: '3–5 days/wk', factor: 1.55 },
  { label: '6–7 days/wk', factor: 1.725 },
] as const

function band(bmi: number) {
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 25) return 'Healthy range'
  if (bmi < 30) return 'Overweight'
  return 'Obese range'
}

function Field({
  label,
  unit,
  value,
  onChange,
  min,
  max,
}: {
  label: string
  unit: string
  value: number
  onChange: (n: number) => void
  min: number
  max: number
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </label>
        <span className="font-display text-2xl text-foreground tabular-nums">
          {value}
          <span className="ml-1 font-sans text-sm text-muted-foreground">{unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-border accent-primary"
        style={{
          background: `linear-gradient(to right, var(--primary) ${((value - min) / (max - min)) * 100}%, var(--border) 0)`,
        }}
      />
    </div>
  )
}

export function BodyCalculator() {
  const [height, setHeight] = useState(172)
  const [weight, setWeight] = useState(74)
  const [age, setAge] = useState(26)
  const [sex, setSex] = useState<'male' | 'female'>('male')
  const [level, setLevel] = useState(1)

  const bmi = weight / (height / 100) ** 2
  const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161)
  const tdee = bmr * activity[level].factor
  const marker = Math.min(100, Math.max(0, ((bmi - 15) / (35 - 15)) * 100))

  return (
    <section aria-labelledby="calc-heading" className="overflow-x-clip border-t border-border py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-4">
          <Eyebrow>Know your numbers</Eyebrow>
          <div id="calc-heading">
            <DisplayHeading lines={['Body', 'calculator.']} className="lg:text-[clamp(2.5rem,4.2vw,4.5rem)]" />
          </div>
          <p data-reveal="" className="max-w-sm leading-relaxed text-muted-foreground">
            Drag the sliders for an estimate of your BMI and daily calories. Bring the numbers to your free trial and
            we&apos;ll turn them into a plan.
          </p>
        </div>

        <div data-reveal="" className="grid gap-px overflow-hidden rounded-sm border border-border bg-border lg:col-span-8 md:grid-cols-2">
          <div className="flex flex-col gap-8 bg-card p-8">
            <div role="radiogroup" aria-label="Sex" className="grid grid-cols-2 gap-2">
              {(['male', 'female'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={sex === s}
                  onClick={() => setSex(s)}
                  className={cn(
                    'h-11 rounded-sm border text-sm font-semibold uppercase tracking-[0.14em] capitalize transition-colors duration-300',
                    sex === s ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground hover:text-foreground',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <Field label="Height" unit="cm" value={height} onChange={setHeight} min={140} max={210} />
            <Field label="Weight" unit="kg" value={weight} onChange={setWeight} min={40} max={150} />
            <Field label="Age" unit="yrs" value={age} onChange={setAge} min={15} max={75} />
            <div className="flex flex-col gap-3">
              <p id="activity-label" className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Activity
              </p>
              <div role="radiogroup" aria-labelledby="activity-label" className="grid grid-cols-2 gap-2">
                {activity.map((a, i) => (
                  <button
                    key={a.label}
                    type="button"
                    role="radio"
                    aria-checked={level === i}
                    onClick={() => setLevel(i)}
                    className={cn(
                      'h-10 rounded-sm border text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-300',
                      level === i ? 'border-foreground text-foreground' : 'border-border text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 bg-background p-8" aria-live="polite">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Your BMI</p>
              <p className="text-glow font-display text-8xl leading-none text-primary tabular-nums">{bmi.toFixed(1)}</p>
              <p className="text-lg text-foreground">{band(bmi)}</p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="relative h-2 rounded-full bg-border">
                <div className="absolute inset-y-0 left-[17.5%] w-[32.5%] bg-muted-foreground/40" />
                <span
                  aria-hidden="true"
                  className="ring-glow absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary transition-[left] duration-500 ease-[var(--ease-out-expo)]"
                  style={{ left: `${marker}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>35</span>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6">
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Resting (BMR)</dt>
                <dd className="font-display text-3xl text-foreground tabular-nums">{Math.round(bmr)} kcal</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">To maintain</dt>
                <dd className="font-display text-3xl text-foreground tabular-nums">{Math.round(tdee)} kcal</dd>
              </div>
            </dl>

            <a
              href={whatsappLink(
                `Hi The Fit Garage, my BMI is ${bmi.toFixed(1)} and maintenance is about ${Math.round(tdee)} kcal. I'd like a plan.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-sm border border-primary text-sm font-semibold uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              Send my numbers to a coach
            </a>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Estimates only (Mifflin–St Jeor). Not medical advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
