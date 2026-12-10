import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/ui/button'
import { profile } from '@/data/content'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])
  return (
    <button
      type="button"
      onClick={() => {
        const next = !dark
        setDark(next)
        try {
          localStorage.setItem('theme', next ? 'dark' : 'light')
        } catch {
          // private mode: the toggle still works for this visit
        }
      }}
      className="inline-flex size-9 items-center justify-center rounded-md hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-transparent transition-colors',
        (scrolled || open) && 'border-border bg-background/85 backdrop-blur-md',
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="font-semibold tracking-tight">
          {profile.shortName}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <ButtonLink href={profile.resume} download="dheeraj_shrivastva_resume.pdf" size="sm" className="hidden sm:inline-flex">
            <Download /> Resume
          </ButtonLink>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md hover:bg-accent md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t px-5 pb-4 md:hidden">
          <ul className="flex flex-col py-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 text-sm hover:bg-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href={profile.resume} download="dheeraj_shrivastva_resume.pdf" className="w-full">
            <Download /> Download resume
          </ButtonLink>
        </div>
      )}
    </header>
  )
}
