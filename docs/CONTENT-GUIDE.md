# Updating content (no coding knowledge needed)

Almost everything lives in **`src/data/profile.ts`**. Open it in VS Code, change the text between quotes, save, then `npm run build` (or push to GitHub and your host rebuilds).

| To change… | Edit in `profile.ts` |
|---|---|
| Intro, headline, email, links | `site` |
| Floating skill labels | `cursorLabels` |
| Big numbers | `metrics`, `aiMetrics` (only verified numbers) |
| Jobs | `experience` (newest first; `track: 'ai'` or `'bim'`) |
| Projects + case studies | `projects` (copy an existing block; `slug` becomes the URL) |
| Education / certificates | `education`, `certifications` (`status: 'completed'` or `'planned'`; add `url` for a verify link) |
| Skills | `skills` (`pro` = expertise, `working` = working knowledge, `learning`) |
| Track pitch & target roles | `tracks` |

**Portrait:** replace `public/images/portrait-bw.webp` (900×1130, transparent background) and `portrait-bw-sm.webp`.

**Résumés:** replace the two PDFs in `public/resume/` (keep the file names), and `public/cv.pdf`. To regenerate them from the site: run `npm run build && npm run preview`, open `/resume/ai` and `/resume/bim`, and use "Print → Save as PDF".

**Project visuals** are generated line drawings (`src/components/Visual.astro`, `visual:` field). To use a real screenshot instead, put it in `public/images/` and replace the `<Visual>` tag in `ProjectList.astro`.

**Colours / fonts:** top of `src/styles/global.css`.

Rule of thumb: if you can't point to a source for a number, leave it out.
