import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Section } from '@/components/section'
import { SkillIcon } from '@/components/ui/skill-icon'
import { skills } from '@/data/content'
import { withLogos } from '@/lib/skill-icons'

// Every skill that has a logo, plus tools shown only here
const TOOLS = withLogos([...skills.flatMap((g) => g.items), 'Stately (XState)'])

// The carousel names the tool behind each logo, not the skill phrasing used in Skills
const LABELS: Record<string, [string, string?]> = {
  'JavaScript (ES6+)': ['JavaScript'],
  'Socket.IO / WebSockets': ['Socket.IO'],
  'Python (basic, Flask)': ['Flask'],
  'GitHub Actions CI/CD': ['GitHub Actions'],
  'Hostinger VPS': ['Hostinger'],
  'Cloudflare (Workers, R2, Tunnels)': ['Cloudflare', 'Workers, R2, Tunnels'],
  'k6 load testing': ['k6'],
  'Stately (XState)': ['Stately', 'XState'],
}
const label = (name: string): [string, string?] => LABELS[name] ?? [name]

function Tile({ name }: { name: string }) {
  const [main, detail] = label(name)
  return (
    <li className="w-28 shrink-0 snap-start sm:w-32">
      <div className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition duration-200 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg hover:shadow-black/5">
        <div className="relative flex aspect-square items-center justify-center bg-gradient-to-br from-muted to-card">
          <span
            className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: 'radial-gradient(circle at 50% 45%, var(--brand-soft), transparent 70%)' }}
            aria-hidden
          />
          <SkillIcon name={name} className="relative size-10 text-foreground/75 transition-transform duration-300 group-hover:scale-110" />
        </div>
        <div className="flex flex-1 flex-col justify-center border-t px-3 py-2.5">
          <span className="line-clamp-2 text-xs font-medium leading-snug">{main}</span>
          {detail && <span className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">{detail}</span>}
        </div>
      </div>
    </li>
  )
}

export function Tools() {
  const track = useRef<HTMLUListElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () => {
      setCanPrev(el.scrollLeft > 4)
      setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  // fade the edges only where there is more to scroll
  const fade = `linear-gradient(to right, ${canPrev ? 'transparent' : '#000'} 0, #000 40px, #000 calc(100% - 40px), ${canNext ? 'transparent' : '#000'} 100%)`

  return (
    <Section id="tools" eyebrow="Toolbox" title="Tools I work with">
      <div aria-roledescription="carousel" aria-label="Tools I work with">
        <div className="-mt-6 mb-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{TOOLS.length} tools · scroll sideways to browse</p>
          <div className="hidden gap-1.5 sm:flex">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => scroll(d)}
                disabled={d === -1 ? !canPrev : !canNext}
                aria-controls="tools-track"
                aria-label={d === -1 ? 'Previous tools' : 'Next tools'}
                className="inline-flex size-8 items-center justify-center rounded-full border bg-background transition hover:bg-accent disabled:pointer-events-none disabled:opacity-30"
              >
                {d === -1 ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
              </button>
            ))}
          </div>
        </div>
        <ul
          ref={track}
          id="tools-track"
          tabIndex={0}
          aria-label="Tools, scroll sideways"
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-3 pt-1 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:mx-0 sm:scroll-px-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ maskImage: fade, WebkitMaskImage: fade }}
        >
          {TOOLS.map((t) => (
            <Tile key={t} name={t} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
