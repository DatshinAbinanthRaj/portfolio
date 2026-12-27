// Generates index.html, 404.html and public/sitemap.xml from content/site.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import * as C from "../content/site.mjs";
import { art } from "../content/art.mjs";

const { person: P } = C;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ext = (href) => /^https?:/.test(href) ? ` target="_blank" rel="noopener"` : "";
const arrow = `<svg class="arr" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 8 2M3.2 2H8v4.8" fill="none" stroke="currentColor" stroke-width="1"/></svg>`;
const btn = (b, cls = "") => `<a class="obtn ${cls}" href="${esc(b.href)}"${ext(b.href)}><span class="obtn-t"><span>${esc(b.label)}</span><span aria-hidden="true">${esc(b.label)}</span></span>${arrow}</a>`;
const words = (s) => s.split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
const sechead = (i, label, cls = "") => `<div class="sechead ${cls}"><span class="idx">[ ${i} / 09 ]</span><span class="lbl">${esc(label)}</span></div>`;
const ring = `<svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="3.6" fill="none" stroke="currentColor"/></svg>`;

const head = (title, desc, path = "/") => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${P.site}${path}">
<meta name="theme-color" content="#000000">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${P.site}${path}">
<meta property="og:image" content="${P.site}/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${P.site}/og.png">
<link rel="preload" href="/fonts/geist-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/fragment-mono-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org", "@type": "Person", name: P.name, url: P.site, email: `mailto:${P.email}`,
  jobTitle: "AI Evaluation and Engineering Technology", address: { "@type": "PostalAddress", addressLocality: "Helsinki", addressCountry: "FI" },
  sameAs: [P.linkedin, P.github],
  alumniOf: ["Haaga-Helia University of Applied Sciences", "Golden Gate University", "Murugappa Polytechnic College"],
})}</script>
<script type="module" src="/src/main.js"></script>
</head>`;

const header = `<header class="hdr">
  <a class="logo" href="#top"><span>${P.brand}—</span><span>©${P.year}</span></a>
  <nav class="hnav" aria-label="Contact">
    <a href="mailto:${P.email}" class="hlink">${ring}<span>${esc(P.email.toUpperCase())}</span></a>
    <a href="${P.cv}" class="hlink two" download><span>DOWNLOAD<br>CV</span></a>
    <a href="${P.linkedin}" class="hlink" target="_blank" rel="noopener">${ring}<span>LINKEDIN</span></a>
  </nav>
  <a class="hire" href="mailto:${P.email}?subject=Hello%20Datshin"><span class="hire-t"><span>HIRE ME</span><span aria-hidden="true">HIRE ME</span></span></a>
</header>`;

const heroSec = `<section class="hero" id="top">
  <div class="hero-stage" aria-hidden="true"><video class="hero-video" autoplay muted loop playsinline preload="auto" poster="/media/hero-poster.webp" width="640" height="800"><source src="/media/hero.webm" type="video/webm"><source src="/media/hero.mp4" type="video/mp4"></video></div>
  <h1 class="hero-title"><span class="sr">${esc(P.name)}: </span>${C.hero.lines.map((l) => `<span class="hl"><span class="hl-i">${esc(l)}</span></span>`).join("")}</h1>
  <p class="sr">${esc(C.hero.intro)}</p>
  <div class="partners">
    <p class="partners-l">${esc(C.workedWith.label.toUpperCase())}</p>
    <div class="marq" aria-label="Organisations I have worked for">
      <div class="marq-t">${[0, 1, 2].map((k) => `<ul ${k ? 'aria-hidden="true"' : ""}>${C.workedWith.names.map((n, i) => `<li class="wm wm${i % 4}">${esc(n)}</li>`).join("")}</ul>`).join("")}</div>
    </div>
  </div>
</section>`;

const aboutSec = `<section class="about">
  <div class="about-pin"><div class="about-in">
    <span class="tag">${esc(C.about.tag.toUpperCase())}</span>
    <p class="about-t blurwords"><span class="w">${esc(C.about.lead)}</span> ${words(C.about.text)}</p>
    ${btn(C.about.button)}
  </div></div>
</section>`;

const X = C.expertise;
const expertiseSec = `<section class="expertise" id="expertise">
  <canvas class="terrain" aria-hidden="true"></canvas><canvas class="terrain3d" aria-hidden="true"></canvas>
  <div class="wrap">
    ${sechead(X.index, X.label.toUpperCase())}
    <div class="exp-grid">
      <div class="exp-left">
        <h2 class="h40">${esc(X.title)}</h2>
        <p class="b16">${esc(X.body)}</p>
        ${btn(X.button)}
      </div>
      <ul class="exp-list blurwords">${X.list.map((s) => `<li>${words(s)}</li>`).join("")}</ul>
    </div>
  </div>
</section>`;

const H = C.howIWork;
const howSec = `<section class="how">
  <div class="how-bg" aria-hidden="true"><canvas class="how-canvas"></canvas><canvas class="drips"></canvas></div>
  <div class="wrapw how-head">${sechead(H.index, H.label.toUpperCase())}</div>
  <div class="how-title">
    <div class="how-badges"><span class="tag">${esc(H.label.toUpperCase())}</span><img class="avatar" src="${H.avatar}" alt="" width="80" height="80"></div>
    <h2 class="how-h2"><span class="rv">${esc(H.titleA)}</span> <span class="rv">${esc(H.titleB)}</span></h2>
    <p class="how-aside">${esc(H.aside.toUpperCase())}<span class="down" aria-hidden="true">↓</span></p>
  </div>
  <ol class="how-list">${H.items.map((it) => `<li class="how-item"><div class="how-in"><span class="how-n">${it.n}</span><h3 class="how-h">${esc(it.title)}</h3><p class="how-p">${esc(it.text.toUpperCase())}</p></div></li>`).join("")}</ol>
  <div class="how-glow" aria-hidden="true"></div>
</section>`;

const PR = C.profile;
const profileSec = `<section class="profile">
  <div class="wrapw">${sechead(PR.index, PR.label.toUpperCase())}</div>
  <div class="wrap prof-grid">
    <div class="prof-left">
      <h2 class="h48"><span>${esc(PR.titleA)}</span><span class="dim">${esc(PR.titleB)}</span></h2>
      ${PR.paras.map((p) => `<p class="b16 grey">${esc(p)}</p>`).join("")}
      ${btn(PR.button)}
    </div>
    <div class="prof-frame"><div class="prof-screen"><img src="${PR.image}" alt="${esc(PR.imageAlt)}" width="1200" height="1400" loading="lazy"></div></div>
  </div>
</section>`;

const E = C.eras;
const card = (c) => `<article class="ecard"><header><h3>${esc(c.title)}</h3><span>${c.n}</span></header><p>${esc(c.text.toUpperCase())}</p></article>`;
const erasSec = `<section class="eras" aria-label="${esc(E.label)}">
  <div class="eras-pin">
    <canvas class="space" aria-hidden="true"></canvas>
    <div class="wrapw eras-head">${sechead(E.index, E.label.toUpperCase())}</div>
    <h2 class="era-title"><span class="era-b"><span>${E.before.a}</span><span>${E.before.b}</span></span><span class="era-a"><span>${E.after.a}</span><span>${E.after.b}</span></span></h2>
    <div class="cards cards-b">${E.before.cards.map(card).join("")}</div>
    <div class="cards cards-a">${E.after.cards.map(card).join("")}</div>
  </div>
</section>`;

const W = C.work;
const workSec = `<section class="work" id="work">
  <div class="wrapw">${sechead(W.index, W.label.toUpperCase())}</div>
  <div class="work-head"><h2 class="h64">${esc(W.title)}</h2><p class="b16 grey">${esc(W.sub)}</p><div class="hair"></div></div>
  <div class="app">
    <div class="app-img" aria-hidden="true"><div class="app-img-in">${W.projects.map((p, i) => `<img src="${p.img}" alt="" width="1600" height="760" loading="lazy" class="${i ? "" : "on"}">`).join("")}</div></div>
    <aside class="app-side">
      <div class="app-top"><span>${esc(W.panel)}</span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="4.5" r="3" fill="currentColor"/><circle cx="11.5" cy="4.5" r="3" fill="currentColor"/><circle cx="4.5" cy="11.5" r="3" fill="currentColor"/><circle cx="11.5" cy="11.5" r="3" fill="currentColor"/></svg></div>
      <div class="tabs" role="tablist" aria-label="Selected work">${W.projects.map((p, i) => `<button role="tab" id="tab-${i}" aria-controls="pane-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" class="tab" style="--dot:${["#ff6b2c", "#ffd21f", "#c4e23a", "#3fc6e8"][i]}"><i></i>${String(i + 1).padStart(2, "0")}: ${esc(p.name)}</button>`).join("")}</div>
    </aside>
    <div class="app-card"><span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
      ${W.projects.map((p, i) => `<div class="pane" role="tabpanel" id="pane-${i}" aria-labelledby="tab-${i}" ${i ? "hidden" : ""}><div class="pane-in"><div class="pane-top"><h3>${String(i + 1).padStart(2, "0")}. ${esc(p.name)}</h3><span class="status st-${p.status}">${esc(C.statusLabel[p.status].toUpperCase())}</span></div><p class="mono12">${esc(p.text.toUpperCase())}</p>${p.href ? `<a class="pane-link" href="${p.href}" target="_blank" rel="noopener">VIEW ON GITHUB ${arrow}</a>` : ""}</div></div>`).join("")}
    </div>
  </div>
</section>`;

const R = C.rules;
const ruleArt = art.filter((a) => a.id.startsWith("rule-"));
const rulesSec = `<section class="rules">
  <div class="rmarq" aria-hidden="true"><div class="rmarq-t">${Array.from({ length: 8 }, () => `<span>${R.marquee}</span><i></i>`).join("")}</div></div>
  <h2 class="sr">${esc(R.label)}</h2>
  <p class="rules-intro">${esc(R.intro)}</p>
  <div class="hair"></div>
  <div class="wrapw rules-head">${sechead(R.index, R.label.toUpperCase())}</div>
  <div class="rules-glow" aria-hidden="true"></div>
  <div class="rules-panel"><ol class="rules-list">${R.list.map((r, i) => {
    const a = ruleArt[i];
    const [t, by] = a.caption.split(" // ");
    return `<li tabindex="0" data-img="/art/${a.id}.webp" data-t="${esc(t.toUpperCase())}" data-by="${esc(by.toUpperCase())}"><span>${String(i + 1).padStart(3, "0")}.</span><span>${esc(r)}</span></li>`;
  }).join("")}</ol></div>
  <div class="rcards" aria-hidden="true"></div>
</section>`;

const S = C.story;
const storySec = `<section class="story">
  <div class="story-glow" aria-hidden="true"></div>
  <div class="story-panel">
    <div class="story-bg" aria-hidden="true"><img src="${S.image}" alt="" width="1920" height="1200" loading="lazy"></div>
    <div class="wrapw">${sechead(S.index, "STORY")}</div>
    <h2 class="story-title">${S.titleLines.map((l) => `<span>${esc(l)}</span>`).join(" ")}</h2>
    <div class="story-card"><span class="story-light" aria-hidden="true"></span>${S.paras.map((p) => `<p>${esc(p)}</p>`).join("")}<a class="sbtn" href="${S.button.href}">${esc(S.button.label.toUpperCase())}</a></div>
  </div>
</section>`;

const F = C.faq;
const faqSec = `<section class="faq" id="contact">
  <div class="faq-panel">
    <div class="wrapw">${sechead(F.index, F.label.toUpperCase(), "dark")}</div>
    <div class="wrap faq-grid">
      <h2 class="h64 faq-title"><span>${esc(F.titleA)}</span><span>${esc(F.titleB)}</span></h2>
      <div class="faq-items">${F.items.map((it, i) => `<div class="faq-item"><span class="faq-n">${String(i + 1).padStart(3, "0")}</span><h3>${esc(it.q)}</h3><p>${esc(it.a)}</p></div>`).join("")}</div>
    </div>
  </div>
  <div class="sign">
    <a class="sign-q" href="mailto:${P.email}?subject=Let%27s%20talk">${esc(C.footer.ask)}</a>
    <a class="sign-a" href="mailto:${P.email}?subject=Let%27s%20talk">${esc(C.footer.cta)} <span class="arrs">${arrow}${arrow}${arrow}</span></a>
  </div>
  <footer class="foot">
    <div class="foot-row">
      <span>© ${P.year} ${esc(P.name.toUpperCase())}</span>
      <span>${esc(P.city.toUpperCase())}</span>
      <a href="mailto:${P.email}">${esc(P.email.toUpperCase())}</a>
      <a href="${P.linkedin}" target="_blank" rel="noopener">LINKEDIN</a>
      <a href="${P.github}" target="_blank" rel="noopener">GITHUB</a>
      <a href="${P.cv}" download>DOWNLOAD CV</a>
      <span>PAINTINGS: PUBLIC DOMAIN, VIA WIKIMEDIA COMMONS</span>
      <a href="#top" class="totop">BACK TO TOP ↑</a>
    </div>
    <div class="giant" aria-hidden="true"><span>${esc(C.footer.wordmark)}</span></div>
  </footer>
</section>`;

const title = `${P.name} | AI Evaluation & Engineering Technology, Helsinki`;
const page = `${head(title, P.description)}
<body>
<a class="skip" href="#main">Skip to content</a>
${header}
<main id="main">
${heroSec}
${aboutSec}
${expertiseSec}
${howSec}
${profileSec}
${erasSec}
${workSec}
${rulesSec}
${storySec}
${faqSec}
</main>
</body>
</html>
`;
writeFileSync("index.html", page);

const nf = `${head(`Page not found | ${P.name}`, P.description, "/404")}
<body class="nf">
${header}
<main id="main" class="nf-main"><p class="mono12">ERROR 404</p><h1 class="h88">This page isn't on the drawing.</h1>${btn({ label: "Back to home", href: "/" })}</main>
</body>
</html>
`;
writeFileSync("404.html", nf.replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"'));

mkdirSync("public", { recursive: true });
writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${P.site}/</loc><changefreq>monthly</changefreq></url></urlset>
`);
console.log("pages built");
