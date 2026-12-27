# datshinabinanth.com

Personal portfolio of Datshin Abinanth Raj. One-page site built with Vite, vanilla JS, GSAP ScrollTrigger, Lenis and three.js. All code and visual assets are original.

## Edit content
Every word on the site lives in `content/site.mjs` (hero, about, expertise, work projects, rules, story, FAQ, footer). Change it there, then build. Keep every statement verifiable; label each project with its real status.

## Commands
```
npm ci
npm run dev       # local dev server
npm run build     # generates index.html, 404.html, sitemap and dist/
npm run preview   # serve dist/
python3 scripts/make-cv.py   # rebuild the public CV PDF (no phone number)
```

## Structure
- `content/site.mjs`: content
- `scripts/build-page.mjs`: renders the HTML from content
- `src/style.css`: all styles (desktop, tablet ≤1099px, mobile ≤809px, reduced motion)
- `src/main.js`: smooth scroll, scroll animations, tabs
- `src/hero3d.js`: hero 3D object (three.js, lazy-loaded)
- `src/fx.js`: canvas backgrounds (terrain, drips, starfield/warp)
- `public/media`: images (project images, graded portrait, story background)

## Deploy and rollback
Vercel project `portfolio` deploys from this repo; `main` is production. Branch previews are created automatically.
Rollback: Vercel dashboard > Deployments > Instant Rollback, or revert the merge commit on `main`.
Older designs remain in branches `ascend-2026`, `redesign-2026` and in the `main` history.

## Role-model photos (rules 001–017)
The hover cards show initials until a photo file exists. To add photos you have the rights to use:
1. Put `rule-NN.webp` files in `public/people/` (NN = 01–17). Leave out any rule without a cleared photo (rule 04 today); its card keeps the initials.
2. Add `content/people-credits.json`: an array of `{ "rule": "001", "person": "...", "file": "rule-01.webp", "credit": "...", "license": "CC BY-SA 4.0", "licenseUrl": "...", "source": "...", "modifications": "Cropped, converted to greyscale WebP" }`.
3. `npm run build`. The cards pick up the files and `/credits` lists each photo's source, credit, licence and changes.
