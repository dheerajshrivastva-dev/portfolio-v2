import { ArrowUpRight } from 'lucide-react'
import { Section } from '@/components/section'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { GitHubIcon } from '@/components/ui/brand-icons'
import { dAuth, now, profile } from '@/data/content'

export function OpenSource() {
  return (
    <Section id="open-source" eyebrow="Open source & now" title="What I publish, and what I'm on">
      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <article className="min-w-0 rounded-2xl border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono text-lg font-semibold">{dAuth.name}</h3>
            <span className="text-sm text-muted-foreground">
              since {dAuth.since} · {dAuth.status}
            </span>
          </div>
          <p className="mt-4 leading-relaxed text-muted-foreground">{dAuth.blurb}</p>
          <pre className="mt-5 overflow-x-auto rounded-lg bg-muted px-4 py-3 font-mono text-sm">
            <code>
              <span className="select-none text-muted-foreground">$ </span>npm i {dAuth.packageName}
            </code>
          </pre>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {dAuth.stack.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={dAuth.href} external size="sm">
              View on npm <ArrowUpRight />
            </ButtonLink>
            <ButtonLink href={profile.links.github} external size="sm" variant="outline">
              <GitHubIcon /> Source
            </ButtonLink>
          </div>
        </article>

        <article className="min-w-0 rounded-2xl border bg-card p-6 sm:p-8">
          <h3 className="text-lg font-semibold tracking-tight">Now</h3>
          <dl className="mt-4 space-y-4">
            {now.map((n) => (
              <div key={n.v} className="grid grid-cols-[7.5rem_1fr] gap-3 text-sm">
                <dt className="text-muted-foreground">{n.k}</dt>
                <dd>
                  {n.v}
                  <span className="mt-0.5 block text-xs text-muted-foreground">{n.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </Section>
  )
}
