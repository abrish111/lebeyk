import { Handshake, Users, Building2, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

type Partner = { icon: LucideIcon; name: string; description: string }

const PARTNERS: Partner[] = [
  {
    icon: Handshake,
    name: 'Enjaz',
    description: 'Leading recruitment partner for workforce solutions',
  },
  {
    icon: Users,
    name: 'Musand',
    description: 'Trusted partner in staffing and human resources',
  },
  {
    icon: Building2,
    name: 'ELMS',
    description: 'Expert partner in labor management',
  },
]

export function Partners() {
  return (
    <section className="bg-background py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Our Partners"
          subtitle="Working with trusted organizations worldwide"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {PARTNERS.map((partner, i) => (
            <Reveal
              key={partner.name}
              delay={i * 100}
              className="group rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <partner.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-bold text-brand-dark">
                {partner.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {partner.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
