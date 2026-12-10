import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { GitHubIcon, LinkedInIcon, NpmIcon } from '@/components/ui/brand-icons'
import { profile, stats } from '@/data/content'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pb-12 pt-14 sm:pb-20 sm:pt-24">
      <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
        <span className="size-1.5 rounded-full bg-brand" aria-hidden />
        Open to full-time roles · remote-friendly
      </p>

      <h1 id="hero-title" className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-4 text-xl font-medium tracking-tight text-balance sm:text-2xl">
        {profile.headline} <span className="text-muted-foreground">({profile.stackLine})</span>
      </p>
      <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{profile.summary}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="#work">
          View BMD24 case study <ArrowRight />
        </ButtonLink>
        <ButtonLink href={profile.resume} download="dheeraj_shrivastva_resume.pdf" variant="outline">
          <Download /> Download resume
        </ButtonLink>
        <ButtonLink href={`mailto:${profile.email}`} variant="outline">
          <Mail /> Email me
        </ButtonLink>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
          <GitHubIcon className="size-4" /> GitHub
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
          <LinkedInIcon className="size-4" /> LinkedIn
        </a>
        <a href={profile.links.npm} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
          <NpmIcon className="size-5" /> npm
        </a>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-4" aria-hidden /> {profile.location}
        </span>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-background p-5">
            <dt className="text-xs text-muted-foreground">{s.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tracking-tight">
              {s.value} <span className="text-sm font-normal text-muted-foreground">{s.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
