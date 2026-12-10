import { Section } from '@/components/section'
import { skills } from '@/data/content'

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="The stack I reach for">
      <dl className="divide-y border-y">
        {skills.map((g) => (
          <div key={g.group} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium">{g.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="rounded-md bg-muted px-2 py-1 text-xs">
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
