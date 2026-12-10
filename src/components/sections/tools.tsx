import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { SkillIcon } from '@/components/ui/skill-icon'
import { skills } from '@/data/content'
import { withLogos } from '@/lib/skill-icons'
import { cn } from '@/lib/utils'

// Every skill that has a logo, plus tools shown only here
const TOOLS = withLogos([...skills.flatMap((g) => g.items), 'Stately (XState)'])

// The carousel names the tool behind each logo, not the skill phrasing used in Skills
const LABELS: Record<string, string> = {
  'JavaScript (ES6+)': 'JavaScript',
  'Socket.IO / WebSockets': 'Socket.IO',
  'Python (basic, Flask)': 'Flask',
  'GitHub Actions CI/CD': 'GitHub Actions',
  'Hostinger VPS': 'Hostinger',
  'Cloudflare (Workers, R2, Tunnels)': 'Cloudflare',
  'k6 load testing': 'k6',
  'Stately (XState)': 'Stately',
}
const label = (name: string) => LABELS[name] ?? name

// tiles on each side of the centre: 9 cards from 768px wide, 5 below
const WIDE_QUERY = '(min-width: 768px)'
const AUTOPLAY_MS = 2400

// shortest signed distance from the active index, wrapping around the loop
function offset(i: number, active: number, n: number) {
  let d = (i - active) % n
  if (d > n / 2) d -= n
  if (d < -n / 2) d += n
  return d
}

function tileStyle(d: number, visible: number): CSSProperties {
  const a = Math.abs(d)
  const hidden = a > visible
  // more cards -> each step shrinks and fades a little less
  const shrink = visible > 2 ? 0.12 : 0.2
  const fade = visible > 2 ? 0.14 : 0.22
  // hidden tiles wait just past the last visible slot, so nothing sits far off-screen
  const x = Math.max(-(visible + 1), Math.min(visible + 1, d))
  return {
    transform: `translateX(calc(var(--step) * ${x})) scale(${1 - shrink * Math.min(a, visible + 1)}) rotateY(${d === 0 ? 0 : d < 0 ? 38 : -38}deg)`,
    zIndex: 20 - a,
    opacity: hidden ? 0 : 1 - fade * a,
    filter: a === 0 ? 'none' : `brightness(${1 - 0.06 * a})`,
    pointerEvents: hidden ? 'none' : 'auto',
  }
}

export function Tools() {
  const n = TOOLS.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [visible, setVisible] = useState(2)
  const drag = useRef<number | null>(null)

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia(WIDE_QUERY)
    const sync = () => setVisible(mq.matches ? 4 : 2)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (paused || reduced) return
    const t = setInterval(() => go(1), AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [paused, reduced, go])

  return (
    <section
      id="tools"
      aria-label="Tools I work with"
      aria-roledescription="carousel"
      className="py-16 sm:py-24"
    >
      {/* bleed to the screen edges so side tiles are not cut at the page padding */}
      <div className="-mx-5 overflow-x-clip sm:-mx-8">
      <div
        tabIndex={0}
        className="relative mx-auto h-44 max-w-5xl touch-pan-y select-none outline-none [--step:84px] [--tile:128px] [perspective:1100px] focus-visible:rounded-2xl focus-visible:ring-2 focus-visible:ring-ring sm:h-52 sm:[--step:112px] sm:[--tile:156px] md:[--step:80px] md:[--tile:136px] lg:[--step:100px] lg:[--tile:150px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
        onPointerDown={(e) => {
          drag.current = e.clientX
          setPaused(true)
        }}
        onPointerUp={(e) => {
          if (drag.current !== null) {
            const dx = e.clientX - drag.current
            if (Math.abs(dx) > 30) go(dx < 0 ? 1 : -1)
          }
          drag.current = null
          if (e.pointerType !== 'mouse') setPaused(false)
        }}
        onPointerCancel={() => {
          drag.current = null
          setPaused(false)
        }}
      >
        {/* soft glow behind the centre tile */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: 'radial-gradient(circle, var(--brand-soft), transparent 70%)' }}
          aria-hidden
        />
        <ul className="relative h-full [transform-style:preserve-3d]">
          {TOOLS.map((t, i) => {
            const d = offset(i, active, n)
            return (
              <li
                key={t}
                className="absolute left-1/2 top-1/2 -ml-[calc(var(--tile)/2)] -mt-[calc(var(--tile)/2)] size-[var(--tile)] transition-[transform,opacity,filter] duration-500 ease-out motion-reduce:transition-none"
                style={tileStyle(d, visible)}
                aria-hidden={d !== 0}
              >
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => d !== 0 && go(d)}
                  aria-label={d === 0 ? label(t) : `Show ${label(t)}`}
                  className={cn(
                    'flex size-full items-center justify-center rounded-2xl border bg-gradient-to-br from-card to-muted shadow-xl shadow-black/10',
                    d === 0 ? 'cursor-default' : 'cursor-pointer',
                  )}
                >
                  <SkillIcon name={t} className="size-[45%] text-foreground/80" />
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      </div>
      <p key={active} className="mt-6 text-center text-sm font-medium animate-fade-in motion-reduce:animate-none" aria-live={paused ? 'polite' : 'off'}>
        {label(TOOLS[active])}
      </p>
    </section>
  )
}
