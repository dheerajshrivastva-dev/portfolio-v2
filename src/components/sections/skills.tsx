import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Section } from '@/components/section'
import { SkillIcon } from '@/components/ui/skill-icon'
import { hasSkillIcon } from '@/lib/skill-icons'
import { skills } from '@/data/content'
import { cn } from '@/lib/utils'

// "Cloudflare (Workers, R2, Tunnels)" -> ["Cloudflare", "Workers, R2, Tunnels"]
function splitName(name: string): [string, string | undefined] {
  const m = name.match(/^(.*?)\s*\((.*)\)$/)
  return m ? [m[1], m[2]] : [name, undefined]
}

// stand-in mark for skills without a logo: "AWS", "VS Code" -> "VC", "Slack" -> "Sl"
function monogram(name: string) {
  const [main] = splitName(name)
  if (/^[A-Z0-9]{2,4}$/.test(main)) return main
  const words = main.split(/[\s/]+/).filter(Boolean)
  return words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : main.slice(0, 2)
}

function SkillTile({ name }: { name: string }) {
  const [main, detail] = splitName(name)
  return (
    <li className="w-32 shrink-0 snap-start sm:w-36">
      <div className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition duration-200 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg hover:shadow-black/5">
        <div className="relative flex aspect-square items-center justify-center bg-gradient-to-br from-muted to-card">
          <span
            className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: 'radial-gradient(circle at 50% 45%, var(--brand-soft), transparent 70%)' }}
            aria-hidden
          />
          {hasSkillIcon(name) ? (
            <SkillIcon
              name={name}
              className="relative size-11 text-foreground/75 transition-transform duration-300 group-hover:scale-110"
            />
          ) : (
            <span className="relative text-2xl font-semibold tracking-tight text-foreground/55" aria-hidden>
              {monogram(name)}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col justify-center border-t px-3 py-2.5">
          <span className="line-clamp-2 text-xs font-medium leading-snug">{main}</span>
          {detail && <span className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">{detail}</span>}
        </div>
      </div>
    </li>
  )
}

function SkillRow({ group, items }: { group: string; items: string[] }) {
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

  const id = `skills-${group.toLowerCase().replace(/[^a-z]+/g, '-')}`
  // fade the edges only where there is more to scroll
  const fade = `linear-gradient(to right, ${canPrev ? 'transparent' : '#000'} 0, #000 40px, #000 calc(100% - 40px), ${canNext ? 'transparent' : '#000'} 100%)`

  return (
    <section aria-labelledby={id} aria-roledescription="carousel" className="py-5">
      <div className="mb-3 flex items-end justify-between gap-4">
        <h3 id={id} className="font-medium">
          {group} <span className="ml-1 text-sm font-normal text-muted-foreground">{items.length}</span>
        </h3>
        <div className="hidden gap-1.5 sm:flex">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => scroll(d)}
              disabled={d === -1 ? !canPrev : !canNext}
              aria-controls={`${id}-track`}
              aria-label={`${d === -1 ? 'Previous' : 'Next'} ${group} skills`}
              className="inline-flex size-8 items-center justify-center rounded-full border bg-background transition hover:bg-accent disabled:pointer-events-none disabled:opacity-30"
            >
              {d === -1 ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={track}
        id={`${id}-track`}
        tabIndex={0}
        aria-label={`${group} skills, scroll sideways`}
        className={cn(
          '-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-3 pt-1 outline-none sm:mx-0 sm:scroll-px-0 sm:px-0',
          'focus-visible:ring-2 focus-visible:ring-ring [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        )}
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      >
        {items.map((s) => (
          <SkillTile key={s} name={s} />
        ))}
      </ul>
    </section>
  )
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="The stack I reach for" intro="Browse each shelf sideways: swipe on a phone, or use the arrows.">
      <div className="-my-5 divide-y">
        {skills.map((g) => (
          <SkillRow key={g.group} group={g.group} items={g.items} />
        ))}
      </div>
    </Section>
  )
}
