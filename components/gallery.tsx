import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const IMAGES = [
  {
    src: '/images/gallery-departure.png',
    caption: 'Successful Candidates Departure',
  },
  {
    src: '/images/gallery-training.png',
    caption: 'Candidate Training Session',
  },
  {
    src: '/images/gallery-sendoff.png',
    caption: 'Airport Sendoff Ceremony',
  },
]

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Our Journey in Images"
          subtitle="Explore our success stories, training sessions, and events."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {IMAGES.map((image, i) => (
            <Reveal
              key={image.caption}
              delay={i * 100}
              className="group relative overflow-hidden rounded-2xl shadow-sm"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={image.src || '/placeholder.svg'}
                  alt={image.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/10 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-4 font-medium text-white">
                  {image.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 rounded-xl border border-brand/40 bg-background px-6 py-3.5 font-semibold text-brand transition-colors hover:bg-secondary"
          >
            View All Gallery
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
