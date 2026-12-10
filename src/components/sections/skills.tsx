import { Section } from '@/components/section'
import { SkillIcon } from '@/components/ui/skill-icon'
import { skills } from '@/data/content'

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="The stack I reach for">
      <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <div
            key={g.group}
            className={i === skills.length - 1 && skills.length % 3 === 1 ? 'bg-card p-6 sm:col-span-2 lg:col-span-3' : 'bg-card p-6'}
          >
            <h3 className="text-sm font-medium">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li key={s} className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-xs">
                  <SkillIcon name={s} className="size-3.5 shrink-0 text-foreground/70" />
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
