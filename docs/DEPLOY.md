# Deployment

The build output is a plain static folder (`dist/`). It runs on any static host.

**Do not switch production until you have reviewed `docs/REVIEW.md` and the staging preview.**

## Option A — Vercel (recommended if the current site is already there)
1. vercel.com → your project for `DatshinAbinanthRaj/portfolio` (or "Add New → Project" and import the repo).
2. Settings → Build: Framework **Astro**, Build command `npm run build`, Output `dist`. Node 20+.
3. Open the preview URL for branch **`redesign-2026`** and review on desktop and phone.
4. When happy: merge `redesign-2026` into `main` (GitHub → Pull request → Merge). Vercel deploys `main` to production.
5. Domain: Settings → Domains → `datshinabinanth.com` and `www.datshinabinanth.com` should already be listed. If not, add them and follow the DNS values Vercel shows (A `76.76.21.21` for the apex, CNAME `cname.vercel-dns.com` for www). Change only those records — never MX/SPF/DKIM/DMARC.

## Option B — Netlify
1. app.netlify.com → Add new site → Import from GitHub → `portfolio`.
2. Build command `npm run build`, publish directory `dist`.
3. Branch deploys: enable for `redesign-2026` to get a preview URL.
4. Domain management → add `datshinabinanth.com`, follow Netlify's DNS instructions.
`public/_redirects` is already included (`/cv.pdf` → AI résumé).

## Option C — Zone.fi or any FTP host
1. `npm run build` on your computer.
2. Upload **the contents** of `dist/` into `htdocs` (or `public_html`) with WebFTP / FileZilla.
3. Pages use folder URLs (`/ai/index.html`), so no server rules are needed.

## After going live — check
- https://datshinabinanth.com loads over HTTPS (padlock).
- `/ai`, `/bim`, `/projects`, `/resume` open; both PDF downloads work.
- Email link opens your mail app.
- Submit `https://datshinabinanth.com/sitemap-index.xml` in Google Search Console.

## Changing the domain later
Edit `site` in `astro.config.mjs`, `url` in `src/data/profile.ts`, and the Sitemap line in `public/robots.txt`.
