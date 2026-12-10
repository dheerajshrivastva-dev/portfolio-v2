import { Contact } from '@/components/sections/contact'
import { Experience } from '@/components/sections/experience'
import { Featured } from '@/components/sections/featured'
import { Hero } from '@/components/sections/hero'
import { Navbar } from '@/components/sections/navbar'
import { OpenSource } from '@/components/sections/open-source'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'
import { Tools } from '@/components/sections/tools'
import { profile } from '@/data/content'

export default function App() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main className="mx-auto max-w-5xl px-5 sm:px-8 [&>section+section]:border-t">
        <Hero />
        <Featured />
        <Projects />
        <OpenSource />
        <Skills />
        <Experience />
        <Tools />
        <Contact />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-5 py-8 text-sm text-muted-foreground sm:px-8">
          <span>© 2026 {profile.name}</span>
          <span>Built with React, Vite and Tailwind CSS</span>
        </div>
      </footer>
    </>
  )
}
