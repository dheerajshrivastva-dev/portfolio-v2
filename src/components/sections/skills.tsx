import { Section } from '@/components/section'
import { skills } from '@/data/content'

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="The stack I reach for">
      <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group} className="bg-card p-6">
            <h3 className="text-sm font-medium">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li key={s} className="rounded-md bg-muted px-2 py-1 text-xs">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
