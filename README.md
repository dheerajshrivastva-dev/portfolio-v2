# portfolio-v2

Personal portfolio of Dheeraj Kumar Shrivastva — https://dheeraj.shrivastva.cloud

Vite + React + TypeScript + Tailwind CSS v4, with shadcn-style tokens and a `cn` helper
so shadcn / 21st.dev components can be dropped into `src/components/ui`.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run lint     # oxlint
npm run build    # type-check + production build into dist/
npm run preview  # serve dist/ locally
```

## Deploy

Static site: run `npm run build` and serve the `dist/` folder. Everything in `public/`
(`resume.pdf`, `robots.txt`, `sitemap.xml`, `assets/`) is copied to the site root.

## Editing content

All copy lives in `src/data/content.ts`. Components in `src/components/sections` only lay it out.

## Project previews

Previews are drawn SVG illustrations, not screenshots: `src/components/illustration.tsx`.
Each project has its own hue (`hue` in `src/data/content.ts`) and each preview names a
scene (`art`), so no two images are the same and they follow light/dark mode.
To add a preview, add a scene to `scenes` and reference it from the project's `previews`.

## Resume

`public/resume.pdf` is a copy of the 2026 resume; replace it with the updated one.
