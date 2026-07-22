import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { WhatWeDo } from '@/components/what-we-do'
import { Stats } from '@/components/stats'
import { Services } from '@/components/services'
import { Countries } from '@/components/countries'
import { Gallery } from '@/components/gallery'
import { Process } from '@/components/process'
import { Partners } from '@/components/partners'
import { Testimonials } from '@/components/testimonials'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <WhatWeDo />
        <Stats />
        <Services />
        <Countries />
        <Gallery />
        <Process />
        <Partners />
        <Testimonials />
      </main>
      <SiteFooter />
    </div>
  )
}
