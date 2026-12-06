# QA and test report — 6 Dec 2026

All results below were measured on the production build (`npm run build`), served locally.

## Build & code
- `astro build`: 22 pages, 0 errors.
- `astro check` (TypeScript): 0 errors, 0 warnings, 0 hints.
- Internal link check over all 22 pages: 0 broken links or missing assets.
- External links: the four GitHub repositories were confirmed to exist (cloned). LinkedIn and happyversesummit.com were not reachable from the test environment — click them once yourself.

## Responsive
Tested at 360, 390, 768, 1024, 1440 and 1920 px on 12 routes: page width never exceeds the viewport (no horizontal scroll). Screenshots: `docs/screenshots/`.
Mobile layout is its own design: stacked hero with portrait under the PORTFOLIO word, hamburger menu, floating labels limited to the hero, single-column work list.

## Lighthouse 12 (mobile preset, simulated throttling)
| Page | Perf | A11y | Best pr. | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| / | 97 | 100 | 100 | 100 | 2.3 s | 0.015 |
| /bim | 97 | 96 | 100 | 100 | 2.1 s | 0.042 |
| /projects | 98 | 98 | 100 | 100 | 2.1 s | 0.003 |
| /contact | 98 | 100 | 100 | 100 | 1.8 s | 0 |
| /certifications | 97 | 100 | 100 | 100 | 1.9 s | 0.082 |
| /experience | 98 | 98 | 100 | 100 | 1.8 s | 0.027 |
| /resume | 99 | 100 | 100 | 100 | 1.5 s | 0.042 |

Desktop preset (/, /ai, /projects/pulsetrace, /contact): Performance 97–100.
Remaining a11y deductions are heading-order warnings (an h3 directly after the page h1 in some lists) — no contrast or keyboard failures.
Real-world scores will differ slightly by host and network.

## Accessibility & motion
- Keyboard: skip link, visible red focus rings, all filters are buttons with `aria-pressed`.
- Colour contrast: button fills use a darker red (#CC2418) so white text passes WCAG AA.
- `prefers-reduced-motion`: all animation, parallax, grain and the custom cursor are switched off; content is visible immediately.
- Custom cursor only on devices with a fine pointer; hidden on touch screens.
- Animations never block content: text is in the HTML and readable without JavaScript.

## Contact form
Validates required fields, email format and minimum message length, with inline errors read by screen readers. There is no backend: on submit it opens the visitor's email app with the message filled in and says so plainly. It never shows a fake "sent" message.

## Not tested
Real iPhone / Android hardware (tested with Chromium device emulation only), Safari and Firefox rendering, the live production host.
