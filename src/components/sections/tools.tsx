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
const SCROLL_STEP_PX = 70 // slow page scroll distance that moves the carousel one card
const MAX_BOOST = 3 // a fast flick moves up to 3x as many cards for the same distance
const DRAG_STEP_PX = 56 // finger / pointer travel that moves one card while swiping
const WHEEL_STEP_PX = 45 // horizontal trackpad scroll that moves one card
const FAST_PX_PER_MS = 1.2 // above this scroll speed, cards move with a shorter animation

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
  const [scrolling, setScrolling] = useState(false)
  const [fast, setFast] = useState(false)
  // swipe state: last x, leftover px, recent velocity, whether it became a drag
  const drag = useRef<{ x: number; t: number; acc: number; v: number; moved: boolean } | null>(null)
  const glide = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const stage = useRef<HTMLDivElement>(null)
  const wasDrag = useRef(false)
  const root = useRef<HTMLElement>(null)

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n])

  // mark the carousel as being driven by the user: stops autoplay, shortens the animation when fast
  const busy = useCallback((isFast: boolean) => {
    setScrolling(true)
    setFast(isFast)
    clearTimeout(idle.current)
    idle.current = setTimeout(() => {
      setScrolling(false)
      setFast(false)
    }, 250)
  }, [])

  // after a fast swipe, keep moving and slow down, like a flicked wheel
  const fling = useCallback(
    (v: number) => {
      clearTimeout(glide.current)
      let cards = Math.min(14, Math.round(Math.abs(v) * 5))
      const dir = v < 0 ? 1 : -1
      let wait = 50
      const tick = () => {
        if (cards-- <= 0) return
        go(dir)
        busy(wait < 140)
        wait *= 1.22
        glide.current = setTimeout(tick, wait)
      }
      tick()
    },
    [go, busy],
  )

  useEffect(() => () => clearTimeout(glide.current), [])

  // horizontal trackpad / shift+wheel scroll moves cards; vertical wheel is left to the page
  useEffect(() => {
    const el = stage.current
    if (!el || reduced) return
    let acc = 0
    const onWheel = (e: WheelEvent) => {
      const dx = e.deltaX || (e.shiftKey ? e.deltaY : 0)
      if (Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return
      e.preventDefault() // also stops the browser back/forward swipe
      clearTimeout(glide.current)
      acc += dx
      const steps = Math.trunc(acc / WHEEL_STEP_PX)
      if (steps !== 0) {
        acc -= steps * WHEEL_STEP_PX
        go(steps)
      }
      busy(Math.abs(dx) > 30)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [reduced, go, busy])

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

  // page scroll drives the carousel while it is on screen: down = forward, up = back,
  // and the faster the scroll, the more cards it moves per pixel
  useEffect(() => {
    if (reduced || !root.current) return
    let inView = false
    let lastY = window.scrollY
    let lastT = performance.now()
    let acc = 0
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting))
    io.observe(root.current)
    const onScroll = () => {
      const y = window.scrollY
      const t = performance.now()
      const dy = y - lastY
      const speed = Math.abs(dy) / Math.max(1, t - lastT)
      lastY = y
      lastT = t
      if (!inView) {
        acc = 0
        return
      }
      // weight the distance by speed: slow ~1x, fast flicks up to MAX_BOOST
      const boost = Math.min(MAX_BOOST, Math.max(1, 0.6 + speed * 0.6))
      acc += dy * boost
      const steps = Math.trunc(acc / SCROLL_STEP_PX)
      if (steps !== 0) {
        acc -= steps * SCROLL_STEP_PX
        go(steps)
      }
      busy(speed > FAST_PX_PER_MS)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
      clearTimeout(idle.current)
    }
  }, [reduced, go, busy])

  useEffect(() => {
    if (paused || reduced || scrolling) return
    const t = setInterval(() => go(1), AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [paused, reduced, scrolling, go])

  return (
    <section
      ref={root}
      id="tools"
      aria-label="Tools I work with"
      aria-roledescription="carousel"
      className="py-12 sm:py-16"
    >
      {/* bleed to the screen edges so side tiles are not cut at the page padding */}
      <div className="-mx-5 overflow-x-clip sm:-mx-8">
      <div
        ref={stage}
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
          clearTimeout(glide.current)
          drag.current = { x: e.clientX, t: e.timeStamp, acc: 0, v: 0, moved: false }
          setPaused(true)
        }}
        onPointerMove={(e) => {
          const s = drag.current
          if (!s) return
          const dx = e.clientX - s.x
          const dt = Math.max(1, e.timeStamp - s.t)
          s.v = 0.7 * (dx / dt) + 0.3 * s.v // smoothed px/ms
          s.x = e.clientX
          s.t = e.timeStamp
          s.acc += dx
          if (!s.moved && Math.abs(s.acc) > 8) {
            s.moved = true
            e.currentTarget.setPointerCapture(e.pointerId) // keep tracking outside the strip
          }
          // cards follow the finger: one card per DRAG_STEP_PX
          const steps = Math.trunc(s.acc / DRAG_STEP_PX)
          if (steps !== 0) {
            s.acc -= steps * DRAG_STEP_PX
            go(-steps)
            busy(Math.abs(s.v) > 0.8)
          }
        }}
        onPointerUp={(e) => {
          const s = drag.current
          drag.current = null
          wasDrag.current = !!s?.moved
          // a flick still moving at release keeps gliding; a held finger stops dead
          if (s?.moved && e.timeStamp - s.t < 80 && Math.abs(s.v) > 0.4) fling(s.v)
          if (e.pointerType !== 'mouse') setPaused(false)
        }}
        onPointerCancel={() => {
          drag.current = null
          setPaused(false)
        }}
        onClickCapture={(e) => {
          // a swipe that ends on a tile should not also select it
          if (wasDrag.current) e.stopPropagation()
          wasDrag.current = false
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
                style={{ ...tileStyle(d, visible), transitionDuration: fast ? '180ms' : '500ms' }}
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
