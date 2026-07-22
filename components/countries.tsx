import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const COUNTRIES = [
  { name: 'Saudi Arabia', code: 'sa' },
  { name: 'UAE', code: 'ae' },
  { name: 'Kuwait', code: 'kw' },
  { name: 'Jordan', code: 'jo' },
  { name: 'Bahrain', code: 'bh' },
]

export function Countries() {
  return (
    <section className="bg-muted/40 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Countries We Serve"
          subtitle="Connecting Ethiopian talent with employers in the Gulf region"
        />
        <div className="flex flex-wrap items-start justify-center gap-8 md:gap-14">
          {COUNTRIES.map((country, i) => (
            <Reveal
              key={country.code}
              delay={i * 90}
              className="group flex w-28 flex-col items-center gap-3"
            >
              <span className="relative h-24 w-24 overflow-hidden rounded-full shadow-md ring-4 ring-background transition-transform group-hover:scale-105">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://flagcdn.com/w320/${country.code}.png`}
                  alt={`${country.name} flag`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </span>
              <p className="text-center text-sm font-semibold text-foreground">
                {country.name}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
