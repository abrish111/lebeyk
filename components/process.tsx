import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const STEPS = [
  { label: 'Apply Online', mark: '1' },
  { label: 'Interview', mark: '2' },
  { label: 'Training', mark: '3' },
  { label: 'Documentation', mark: '4' },
  { label: 'Visa & Travel', mark: '5' },
  { label: 'Placement', mark: 'check' },
]

export function Process() {
  return (
    <section className="bg-muted/40 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Our Recruitment Process"
          subtitle="Step by step guide to your international employment journey"
        />
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {STEPS.map((step, i) => {
            const isLast = step.mark === 'check'
            return (
              <Reveal
                key={step.label}
                delay={i * 80}
                className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
              >
                <div
                  className={
                    'flex h-14 w-14 items-center justify-center rounded-full font-serif text-xl font-bold ' +
                    (isLast
                      ? 'bg-gold text-brand-dark'
                      : 'bg-brand text-brand-foreground')
                  }
                >
                  {isLast ? <Check className="h-6 w-6" /> : step.mark}
                </div>
                <p className="mt-4 text-sm font-semibold text-foreground">
                  {step.label}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
