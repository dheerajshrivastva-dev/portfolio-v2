import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { Illustration } from '@/components/illustration'
import type { Preview } from '@/data/content'
import { cn } from '@/lib/utils'

const keyOf = (p: Preview) => ('src' in p ? p.src : p.art)

export function Gallery({ previews, project, hue, className }: {
  previews: Preview[]
  project: string
  hue: number
  className?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [missing, setMissing] = useState<ReadonlySet<string>>(new Set())
  const [onFallback, setOnFallback] = useState<ReadonlySet<string>>(new Set())

  // WebP first, then the PNG fallback, then hide the tile
  const failed = (p: Extract<Preview, { src: string }>) => {
    if (p.fallback && !onFallback.has(p.src)) setOnFallback((s) => new Set(s).add(p.src))
    else setMissing((m) => new Set(m).add(p.src))
  }

  // screenshot tiles whose file failed to load are hidden, and skipped in the lightbox
  const shown = previews.filter((p) => !missing.has(keyOf(p)))
  const isShot = shown.some((p) => 'src' in p)

  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const step = (d: number) => setIndex((i) => (i + d + shown.length) % shown.length)
  const cur = shown[Math.min(index, shown.length - 1)]

  const media = (p: Preview, large: boolean): ReactNode =>
    'src' in p ? (
      <img
        key={onFallback.has(p.src) ? 'fallback' : 'primary'}
        src={onFallback.has(p.src) && p.fallback ? p.fallback : p.src}
        alt={p.alt}
        loading={large ? undefined : 'lazy'}
        decoding="async"
        onError={() => failed(p)}
        className={cn(
          'block w-full object-contain',
          large ? 'max-h-[78vh]' : 'aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.03]',
        )}
      />
    ) : (
      <Illustration
        kind={p.art}
        hue={hue}
        label={`${project} — ${p.label}`}
        className={cn('block w-full', !large && 'aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.03]')}
      />
    )

  return (
    <>
      <div className={cn('grid gap-3', className)}>
        {shown.map((p, i) => (
          <button
            key={keyOf(p)}
            type="button"
            data-shot
            onClick={() => open(i)}
            className="group relative overflow-hidden rounded-lg border bg-muted text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Enlarge ${'src' in p ? 'screenshot' : 'illustration'}: ${project}, ${p.label}`}
          >
            {media(p, false)}
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent px-2.5 pb-1.5 pt-5 text-[11px] font-medium text-white">
              {p.label}
              <Maximize2 className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={`${project} previews`}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto w-[min(92vw,960px)] rounded-xl border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {cur && (
          <>
            <div className="flex items-center justify-between border-b px-4 py-2.5 text-sm">
              <span className="font-medium">
                {project} · {cur.label}
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  {Math.min(index, shown.length - 1) + 1}/{shown.length}
                </span>
              </span>
              <button type="button" onClick={() => dialog.current?.close()} className="rounded-md p-1.5 hover:bg-accent" aria-label="Close">
                <X className="size-4" />
              </button>
            </div>
            <div className="relative bg-muted">
              {media(cur, true)}
              {shown.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border bg-background/90 p-2 shadow hover:bg-accent"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border bg-background/90 p-2 shadow hover:bg-accent"
                    aria-label="Next"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </>
              )}
            </div>
            {!isShot && <p className="border-t px-4 py-2 text-xs text-muted-foreground">Illustration, not a screenshot.</p>}
          </>
        )}
      </dialog>
    </>
  )
}
