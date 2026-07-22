import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const TESTIMONIALS = [
  {
    quote:
      'I found a great job in Saudi Arabia through their agency. The process was smooth and professional.',
    name: 'Abebech T.',
    location: 'Placed in Saudi Arabia',
  },
  {
    quote:
      "The training prepared me well for my role as a nanny in Dubai. I'm grateful for the support.",
    name: 'Biruk M.',
    location: 'Placed in Dubai',
  },
  {
    quote:
      'From application to placement, they guided me every step. Highly recommended for overseas jobs.',
    name: 'Kebede F.',
    location: 'Placed in Kuwait',
  },
]

export function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-brand-dark via-brand to-brand-dark py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Success Stories"
          subtitle="Real stories from people who found their dream jobs through us"
          light
        />
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, i) => (
            <Reveal
              key={item.name}
              delay={i * 100}
              className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-8 backdrop-blur"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-gold/40" />
              <Quote className="h-8 w-8 text-gold" />
              <p className="mt-4 leading-relaxed text-white/90">
                &quot;{item.quote}&quot;
              </p>
              <p className="mt-6 font-semibold text-white">- {item.name}</p>
              <p className="text-sm text-white/70">{item.location}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
