import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Illustration } from '@/components/illustration'
import type { Preview } from '@/data/content'
import { cn } from '@/lib/utils'

export function Gallery({ previews, project, hue, className }: {
  previews: Preview[]
  project: string
  hue: number
  className?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)

  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const step = (d: number) => setIndex((i) => (i + d + previews.length) % previews.length)
  const cur = previews[index]

  return (
    <>
      <div className={cn('grid gap-3', className)}>
        {previews.map((p, i) => (
          <button
            key={p.art}
            type="button"
            onClick={() => open(i)}
            className="group relative overflow-hidden rounded-lg border bg-muted text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Enlarge illustration: ${project}, ${p.label}`}
          >
            <Illustration
              kind={p.art}
              hue={hue}
              label={`${project} — ${p.label}`}
              className="block aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent px-2.5 pb-1.5 pt-5 text-[11px] font-medium text-white">
              {p.label}
              <Maximize2 className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={`${project} illustrations`}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto w-[min(92vw,960px)] rounded-xl border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between border-b px-4 py-2.5 text-sm">
          <span className="font-medium">
            {project} · {cur.label}
            <span className="ml-2 font-mono text-xs text-muted-foreground">
              {index + 1}/{previews.length}
            </span>
          </span>
          <button type="button" onClick={() => dialog.current?.close()} className="rounded-md p-1.5 hover:bg-accent" aria-label="Close">
            <X className="size-4" />
          </button>
        </div>
        <div className="relative">
          <Illustration kind={cur.art} hue={hue} label={`${project} — ${cur.label}`} className="block w-full" />
          {previews.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border bg-background/90 p-2 shadow hover:bg-accent"
                aria-label="Previous illustration"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border bg-background/90 p-2 shadow hover:bg-accent"
                aria-label="Next illustration"
              >
                <ChevronRight className="size-4" />
              </button>
            </>
          )}
        </div>
        <p className="border-t px-4 py-2 text-xs text-muted-foreground">Illustration, not a screenshot.</p>
      </dialog>
    </>
  )
}
