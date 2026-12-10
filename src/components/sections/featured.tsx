import { ArrowUpRight } from 'lucide-react'
import { Gallery } from '@/components/gallery'
import { Section } from '@/components/section'
import { Badge, StatusBadge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { featured as f } from '@/data/content'

export function Featured() {
  return (
    <Section id="work" eyebrow="Featured work" title="Case study: BookMyDay (BMD24)">
      <article className="overflow-hidden rounded-2xl border bg-card">
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:[&:not(:has([data-shot]))]:grid-cols-1">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge>{f.status}</StatusBadge>
              <span className="text-sm text-muted-foreground">{f.period}</span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">{f.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {f.role} · {f.org}
            </p>
            <p className="mt-5 leading-relaxed text-muted-foreground">{f.blurb}</p>

            <dl className="mt-6 grid grid-cols-3 gap-4">
              {f.facts.map((x) => (
                <div key={x.label}>
                  <dt className="text-xs text-muted-foreground">{x.label}</dt>
                  <dd className="text-xl font-semibold tracking-tight">{x.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <ButtonLink href={f.href} external>
                Visit {f.hrefLabel} <ArrowUpRight />
              </ButtonLink>
            </div>
          </div>

          <Gallery previews={f.previews} project={f.name} hue={f.hue} className="grid-cols-2 content-start" />
        </div>

        <div className="border-t">
          <ol className="divide-y">
            {f.caseStudy.map((c, i) => (
              <li key={c.title} className="grid gap-3 p-6 sm:grid-cols-[12rem_1fr] sm:p-10 sm:py-8">
                <h4 className="flex items-baseline gap-3 font-medium">
                  <span className="font-mono text-xs text-brand">0{i + 1}</span>
                  {c.title}
                </h4>
                <div className="space-y-3 leading-relaxed text-muted-foreground">
                  {c.body.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-2 border-t p-6 sm:px-10">
            {f.stack.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>
        </div>
      </article>
    </Section>
  )
}
