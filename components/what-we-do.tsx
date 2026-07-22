import {
  UserCheck,
  Plane,
  Briefcase,
  FileSignature,
  Globe,
  HeartHandshake,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

type Service = {
  icon: LucideIcon
  title: string
  description: string
}

const SERVICES: Service[] = [
  {
    icon: UserCheck,
    title: 'Candidate Assessment',
    description:
      'We evaluate your skills, experience, and training to find the best-fit opportunities in countries like Saudi Arabia, UAE, Kuwait, and Jordan.',
  },
  {
    icon: Plane,
    title: 'Visa & Travel',
    description:
      'Our dedicated team manages the entire visa processing and travel coordination, ensuring a seamless relocation.',
  },
  {
    icon: Briefcase,
    title: 'Job Matching',
    description:
      'We match qualified Ethiopian workers with vetted Middle Eastern employers across diverse sectors, including healthcare, construction, and hospitality.',
  },
  {
    icon: FileSignature,
    title: 'Placement Services',
    description:
      'We guide you through the employment contract signing, ensuring all legal and fair practice standards are met.',
  },
  {
    icon: Globe,
    title: 'Cultural Orientation',
    description:
      'Comprehensive orientation programs help you understand local customs and workplace culture for a successful transition.',
  },
  {
    icon: HeartHandshake,
    title: 'Post-Placement Care',
    description:
      'We provide ongoing support, including welfare checks, financial management guidance, and assistance with any issues throughout your employment term.',
  },
]

export function WhatWeDo() {
  return (
    <section id="recruitment" className="bg-muted/40 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="What We Do"
          subtitle="Comprehensive support from application to your new life abroad"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.title}
              delay={(i % 3) * 90}
              className="group rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-md"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <service.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-bold text-brand-dark">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
