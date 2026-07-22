import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

export function SectionHeading({
  title,
  subtitle,
  light = false,
}: {
  title: string
  subtitle?: string
  light?: boolean
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <h2
        className={cn(
          'font-serif text-3xl font-bold md:text-4xl',
          light ? 'text-white' : 'text-brand-dark',
        )}
      >
        {title}
      </h2>
      <span className="mx-auto mt-4 block h-1 w-20 rounded-full bg-gold" />
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed md:text-lg',
            light ? 'text-white/80' : 'text-muted-foreground',
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
