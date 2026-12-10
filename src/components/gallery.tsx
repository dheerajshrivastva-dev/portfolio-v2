import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from 'lucide-react'
import { useRef, useState } from 'react'
import type { Preview } from '@/data/content'
import { cn } from '@/lib/utils'

function Shot({ p, project, missing, onMissing, onOpen, className }: {
  p: Preview
  project: string
  missing: boolean
  onMissing: () => void
  onOpen: () => void
  className?: string
}) {
  if (missing) {
    // placeholder until the screenshot file is added
    return (
      <div
        className={cn(
          'flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted/50 text-center text-xs text-muted-foreground',
          className,
        )}
      >
        <ImageOff className="size-4" aria-hidden />
        <span>Screenshot coming soon · {p.label}</span>
      </div>
    )
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        'group relative aspect-[16/10] overflow-hidden rounded-lg border bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
      aria-label={`Open screenshot: ${project}, ${p.label}`}
    >
      <img
        src={p.src}
        alt={`${project} — ${p.label}`}
        loading="lazy"
        decoding="async"
        onError={onMissing}
        className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6 text-left text-xs font-medium text-white">
        {p.label}
        <Maximize2 className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
      </span>
    </button>
  )
}

export function Gallery({ previews, project, className, itemClassName }: {
  previews: Preview[]
  project: string
  className?: string
  itemClassName?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [missing, setMissing] = useState<ReadonlySet<string>>(new Set())

  // the lightbox only steps through screenshots that loaded
  const shown = previews.filter((p) => !missing.has(p.src))

  const open = (src: string) => {
    setIndex(Math.max(0, shown.findIndex((p) => p.src === src)))
    dialog.current?.showModal()
  }
  const step = (d: number) => setIndex((i) => (i + d + shown.length) % shown.length)

  const cur = shown[index]

  return (
    <>
      <div className={cn('grid gap-3', className)}>
        {previews.map((p) => (
          <Shot
            key={p.src}
            p={p}
            project={project}
            missing={missing.has(p.src)}
            onMissing={() => setMissing((m) => new Set(m).add(p.src))}
            onOpen={() => open(p.src)}
            className={itemClassName}
          />
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={`${project} screenshots`}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto max-h-[92vh] w-[min(92vw,1100px)] rounded-xl border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between border-b px-4 py-2.5 text-sm">
          <span className="font-medium">
            {project} · {cur?.label}
            <span className="ml-2 font-mono text-xs text-muted-foreground">
              {index + 1}/{shown.length}
            </span>
          </span>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded-md p-1.5 hover:bg-accent"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="relative bg-muted">
          {cur && (
            <img
              src={cur.src}
              alt={`${project} — ${cur.label}`}
              className="mx-auto max-h-[78vh] w-auto object-contain"
            />
          )}
          {shown.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border bg-background/90 p-2 shadow hover:bg-accent"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border bg-background/90 p-2 shadow hover:bg-accent"
                aria-label="Next screenshot"
              >
                <ChevronRight className="size-4" />
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
