'use client'

import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { useState } from 'react'
import { site } from '@/lib/site'
import { DisplayHeading, Eyebrow } from './section-heading'

export function Visit() {
  const [mapLoaded, setMapLoaded] = useState(false)

  return (
    <section id="visit" className="overflow-x-clip border-t border-border py-24 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-10 lg:col-span-5">
          <div className="flex flex-col gap-6">
            <Eyebrow>Visit</Eyebrow>
            <DisplayHeading lines={['Up the', 'stairs.']} />
          </div>

          <dl data-reveal="" className="flex flex-col">
            <div className="flex gap-5 border-t border-border py-6">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Address</dt>
                <dd className="text-lg leading-relaxed text-foreground">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </dd>
                <dd className="text-sm text-muted-foreground">Plus code {site.address.plusCode}</dd>
              </div>
            </div>
            <div className="flex gap-5 border-t border-border py-6">
              <Clock className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Hours</dt>
                <dd className="text-lg text-foreground">Open daily &middot; closes {site.closingTime}</dd>
                <dd className="text-sm text-muted-foreground">Holiday hours may vary &mdash; call ahead.</dd>
              </div>
            </div>
            <div className="flex gap-5 border-y border-border py-6">
              <Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Phone</dt>
                <dd>
                  <a href={site.phoneHref} className="text-lg text-foreground underline-offset-4 hover:underline">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>

          <div data-reveal="" className="flex flex-col gap-3 sm:flex-row">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow inline-flex h-14 flex-1 items-center justify-center gap-3 rounded-sm bg-primary px-6 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:-translate-y-0.5"
            >
              <Navigation className="size-4" aria-hidden="true" />
              Get directions
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex h-14 flex-1 items-center justify-center gap-3 rounded-sm border border-border px-6 text-sm font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call now
            </a>
          </div>
        </div>

        <div
          data-reveal-curtain=""
          className="curtain relative min-h-[26rem] overflow-hidden rounded-sm border border-border bg-card lg:col-span-7"
        >
          {mapLoaded ? (
            <iframe
              title="Map showing The Fit Garage in Bresthwarpet, Raichur"
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180"
            />
          ) : (
            <button
              type="button"
              onClick={() => setMapLoaded(true)}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-6"
            >
              <span className="relative flex size-20 items-center justify-center">
                <span className="pulse-ring absolute inset-0 rounded-full bg-primary" />
                <span className="ring-glow relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <MapPin className="size-6" aria-hidden="true" />
                </span>
              </span>
              <span className="flex flex-col items-center gap-1">
                <span className="font-display text-3xl uppercase text-foreground">Load the map</span>
                <span className="text-sm text-muted-foreground">Bresthwarpet, Raichur &middot; above FirstCry</span>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
