# Existing site audit, backup and rollback

## What the current site is (checked 6 Dec 2026)
- **Live URL:** https://datshinabinanth.com (also www.)
- **Framework:** Astro 7.3.5 (from the page's generator tag)
- **Source:** GitHub `DatshinAbinanthRaj/portfolio`, branch `main` (2 commits). Built with Tailwind 4, GSAP and Lenis.
- **Hosting provider:** **Vercel**, connected to the GitHub repo. Every push to `main` deploys to production (GitHub shows one Production deployment from commit 4c6bfa8, `portfolio-jfn7vt0x2-datshin-abinanth-raj.vercel.app`). Other branches get preview deployments.
- **Pages:** one page with anchors (#selected-work, #about, #skills, #experience, #contact) and `/cv.pdf`.
- **Issues found:** canonical and Open Graph URLs point to `datshin.dev` instead of your domain; several unverifiable statistics (some still marked "(CHECK)" in the code); a contact form that shows a success message without a backend; GGU listed as a completed bachelor's degree; phone number and home district published.

## Backup
- The current production source is untouched on `main` in `DatshinAbinanthRaj/portfolio`. Nothing was deleted or force-pushed.
- The redesign lives on a separate branch: **`redesign-2026`** (same repo). If your host creates preview deployments for branches, that preview is your staging site.
- The last production commit before the redesign is **4c6bfa8** on `main`.
- Do not touch DNS records. Email records (MX, SPF, DKIM, DMARC) are unaffected by deploying a new site build.

## Old URLs
- `/cv.pdf` keeps working (file copied, plus a `_redirects` rule for Netlify).
- Old anchors (`/#experience`, `/#skills`, `/#contact`) still exist on the new home page.

## Rollback
- **Vercel:** Deployments → pick the last deployment from `main` before the switch → "Promote to Production" (instant).
- **Netlify:** Deploys → pick the previous deploy → "Publish deploy" (instant).
- **Git:** set the production branch back to `main`, or `git revert` the merge commit.
