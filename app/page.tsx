import { About } from '@/components/about'
import { BodyCalculator } from '@/components/body-calculator'
import { Coach } from '@/components/coach'
import { Contact } from '@/components/contact'
import { Facilities } from '@/components/facilities'
import { ScrollProgress } from '@/components/fx'
import { Gallery } from '@/components/gallery'
import { GoalFinder } from '@/components/goal-finder'
import { Hero } from '@/components/hero'
import { IntroSplash } from '@/components/intro-splash'
import { Journey } from '@/components/journey'
import { LeadModal, StickyTrialBar } from '@/components/lead-capture'
import { Marquee } from '@/components/marquee'
import { Membership } from '@/components/membership'
import { Programs } from '@/components/programs'
import { RevealObserver } from '@/components/reveal-observer'
import { Reviews } from '@/components/reviews'
import { SiteFooter, WhatsAppButton } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SmoothScroll } from '@/components/smooth-scroll'
import { Testimonials } from '@/components/testimonials'
import { Trainers } from '@/components/trainers'
import { Transformations } from '@/components/transformations'
import { Visit } from '@/components/visit'

export default function Page() {
  return (
    <>
      <IntroSplash />
      <SmoothScroll />
      <RevealObserver />
      <ScrollProgress />
      <SiteHeader />
      <main className="overflow-x-clip">
        <Hero />
        <Marquee />
        <About />
        <Transformations />
        <Facilities />
        <Programs />
        <Coach />
        <Trainers />
        <GoalFinder />
        <Journey />
        <Membership />
        <Reviews />
        <Testimonials />
        <BodyCalculator />
        <Gallery />
        <Visit />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <StickyTrialBar />
      <LeadModal />
    </>
  )
}
