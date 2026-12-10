import { ArrowUpRight, Check } from 'lucide-react'
import { Gallery } from '@/components/gallery'
import { Section } from '@/components/section'
import { Badge, StatusBadge } from '@/components/ui/badge'
import { archive, projects, type Project } from '@/data/content'
import { cn } from '@/lib/utils'

function ProjectCard({ p, wide }: { p: Project; wide?: boolean }) {
  return (
    <article className={cn('flex min-w-0 flex-col rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-black/5', wide && 'md:col-span-2')}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {p.role} · {p.org} · {p.period}
          </p>
        </div>
        <StatusBadge>{p.status}</StatusBadge>
      </div>

      <div className={cn('mt-5 grid gap-6', wide && 'lg:grid-cols-[1fr_1.1fr]')}>
        <div>
          <p className="text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <Gallery
          previews={p.previews}
          project={p.name}
          hue={p.hue}
          className={cn(p.previews.length >= 3 ? 'grid-cols-3' : 'grid-cols-2', 'content-start')}
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <Badge key={s}>{s}</Badge>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
        <span className="text-muted-foreground">{p.usesDAuth ? 'Uses d-auth' : 'Standalone'}</span>
        {p.href && (
          <a href={p.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-brand hover:underline">
            Visit <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only">{p.name}</span>
          </a>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="More things I've built"
      intro="Previews are illustrations of each product's main screens, not screenshots."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} wide={i === 0} />
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-medium text-muted-foreground">Earlier work</h3>
        <ul className="mt-4 divide-y rounded-2xl border">
          {archive.map((a) => (
            <li key={a.name} className="grid gap-1 p-5 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <p className="font-medium">{a.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{a.blurb}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{a.stack}</p>
              </div>
              <div className="text-sm text-muted-foreground sm:text-right">
                <p>{a.period}</p>
                <p>{a.status}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
