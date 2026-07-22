import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const SERVICES = [
  { title: 'Housemaids', image: '/images/housemaids.png' },
  { title: 'Hair Stylist', image: '/images/hair-stylist.png' },
  { title: 'Caregivers', image: '/images/caregivers.png' },
  { title: 'Gardeners', image: '/images/gardeners.png' },
  { title: 'Drivers', image: '/images/drivers.png' },
]

export function Services() {
  return (
    <section id="about" className="bg-background py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Our Services"
          subtitle="We connect skilled Ethiopian workers with employers across the Gulf region"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.title}
              delay={(i % 5) * 80}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={service.image || '/placeholder.svg'}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-serif text-lg font-bold text-brand-dark">
                  {service.title}
                </h3>
                <span className="mt-1 inline-block text-xs font-bold uppercase tracking-wide text-whatsapp">
                  Available
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
