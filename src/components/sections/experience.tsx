import { Section } from '@/components/section'
import { experience } from '@/data/content'
import { cn } from '@/lib/utils'

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="4.5 years at IESoft, freelance since 2023">
      <ol className="relative space-y-10 border-l pl-6 sm:pl-8">
        {experience.map((e) => (
          <li key={e.date} className="relative">
            <span
              className={cn(
                'absolute -left-[31px] top-1.5 size-2.5 rounded-full border-2 border-background ring-1 ring-border sm:-left-[39px]',
                e.current ? 'bg-brand ring-brand' : 'bg-muted-foreground/40',
              )}
              aria-hidden
            />
            <p className="text-sm text-muted-foreground">
              {e.date}
              {e.current && <span className="ml-2 font-medium text-brand">Current</span>}
            </p>
            <h3 className="mt-1 font-semibold">{e.title}</h3>
            <p className="text-sm text-muted-foreground">{e.org}</p>
            {e.points.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm marker:text-muted-foreground">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}
