import { MessageCircle, Phone } from 'lucide-react'
import { navLinks, site, whatsappLink } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border pt-20 pb-28 md:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            <p className="font-display text-3xl uppercase text-foreground">
              The Fit <span className="text-primary">Garage</span>
            </p>
            <p className="max-w-xs leading-relaxed text-muted-foreground">
              {site.address.line1}, {site.address.line2}
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3 md:col-span-4">
            <a href={site.phoneHref} className="flex items-center gap-3 text-foreground hover:text-primary">
              <Phone className="size-4" aria-hidden="true" /> {site.phoneDisplay}
            </a>
            <a
              href={whatsappLink('Hi The Fit Garage!')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-foreground hover:text-primary"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp us
            </a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
              Google Maps &amp; reviews
            </a>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="font-display text-[clamp(4rem,17vw,16rem)] uppercase leading-[0.8] tracking-tight text-foreground/5 select-none"
        >
          Fit Garage
        </p>

        <div className="flex flex-col justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
          <p>&copy; {new Date().getFullYear()} The Fit Garage, Raichur.</p>
          <a href="#top" className="hover:text-foreground">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  )
}

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink('Hi The Fit Garage, I have a question.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Fit Garage on WhatsApp"
      className="btn-glow group fixed right-5 bottom-5 z-40 hidden h-14 md:flex items-center gap-3 rounded-full bg-primary px-5 text-primary-foreground hover:-translate-y-1"
    >
      <span className="relative flex size-2.5">
        <span className="pulse-ring absolute inset-0 rounded-full bg-primary-foreground" />
        <span className="relative size-2.5 rounded-full bg-primary-foreground" />
      </span>
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden text-sm font-semibold uppercase tracking-[0.12em] sm:inline">WhatsApp</span>
    </a>
  )
}
