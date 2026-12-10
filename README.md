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

## Images still to add

Missing screenshots show a "Screenshot coming soon" placeholder.

- BookMyDay: `public/assets/projects/bmd24-{home,booking,admin,planner}.png`
  (customer app home, booking flow, admin dashboard, planner chat)
- The other project images in `public/assets/projects/` are labelled placeholders; replace
  them with real screenshots (16:10 works best).
- `public/resume.pdf` is a copy of the 2026 resume; replace it with the updated one.
