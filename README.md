# datshinabinanth.com — portfolio v2

Cinematic dark portfolio for **Datshin Abinanth Raj** (Helsinki): one personal brand, two career tracks — **AI & Human Data** and **BIM & Structural Engineering**.

Built with **Astro 7** (static output, no server, no database, no paid APIs), plain CSS and a small TypeScript file for motion.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
npm run check      # type check
```

## Routes

| Route | Page |
|---|---|
| `/` | Home: hero, two tracks, selected work, numbers, experience, skills, education, philosophy, contact |
| `/ai` | AI & Human Data recruiter page |
| `/bim` | BIM & Engineering recruiter page |
| `/projects` | All projects, filterable |
| `/projects/<slug>` | Case study (11 pages) |
| `/experience` | Filterable career timeline |
| `/certifications` | Education, research and certifications |
| `/resume` | Résumé center (2 PDFs, 2 print profiles) |
| `/resume/ai`, `/resume/bim` | Print-friendly profiles (source of the PDFs) |
| `/contact` | Contact details and form |
| `/cv.pdf` | Kept from the old site (copy of the AI résumé) |

## Where things are

```
src/data/profile.ts      ← ALL text, jobs, projects, skills, certifications. Edit here.
src/pages/               ← one file per route
src/components/          ← reusable blocks (hero cursors, project list, timeline, …)
src/styles/global.css    ← design tokens (colours, fonts, spacing) and shared styles
src/scripts/main.ts      ← animations, filters, counters, contact form
public/images/           ← portrait (B&W and colour)
public/resume/           ← résumé PDFs
docs/                    ← review list, deployment, QA report, licences, screenshots
```

See `docs/CONTENT-GUIDE.md` to update content, `docs/DEPLOY.md` to publish, and `docs/REVIEW.md` for facts to confirm before going live.
