// Generates index.html, 404.html and public/sitemap.xml from content/site.mjs
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import * as C from "../content/site.mjs";
import { art } from "../content/art.mjs";
import * as K from "../content/certs.mjs";

const { person: P } = C;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ext = (href) => /^https?:/.test(href) ? ` target="_blank" rel="noopener"` : "";
const arrow = `<svg class="arr" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 8 2M3.2 2H8v4.8" fill="none" stroke="currentColor" stroke-width="1"/></svg>`;
const btn = (b, cls = "") => `<a class="obtn ${cls}" href="${esc(b.href)}"${ext(b.href)}><span class="obtn-t"><span>${esc(b.label)}</span><span aria-hidden="true">${esc(b.label)}</span></span>${arrow}</a>`;
const words = (s) => s.split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
const sechead = (i, label, cls = "", total = "10") => `<div class="sechead ${cls}"><span class="idx">[ ${i} / ${total} ]</span><span class="lbl">${esc(label)}</span></div>`;
const ring = `<svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="3.6" fill="none" stroke="currentColor"/></svg>`;

const head = (title, desc, path = "/", entry = "/src/main.js") => `<!doctype html>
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
<script type="module" src="${entry}"></script>
</head>`;

const navLinks = (home) => [
  { href: `mailto:${P.email}`, label: P.email.toUpperCase(), ring: true },
  { href: home ? "#experience" : "/#experience", label: "EXPERIENCE", ring: true },
  { href: P.cv, label: "DOWNLOAD CV", dl: true },
  { href: P.linkedin, label: "LINKEDIN", ring: true, ext: true },
  { href: P.github, label: "GITHUB", ring: true, ext: true },
  { href: P.certifications, label: "CERTIFICATIONS", ring: true, cur: !home },
];
const header = (home = true) => `<header class="hdr">
  <a class="logo" href="${home ? "#top" : "/"}"><span>${P.brand}—</span><span>©${P.year}</span></a>
  <nav class="hnav" aria-label="Main">
    ${navLinks(home).map((l) => `<a href="${esc(l.href)}" class="hlink"${l.dl ? " download" : ""}${l.ext ? ` target="_blank" rel="noopener"` : ""}${l.cur ? ` aria-current="page"` : ""}>${l.ring ? ring : ""}<span>${esc(l.label)}</span></a>`).join("\n    ")}
  </nav>
  <a class="hire" href="mailto:${P.email}?subject=Hello%20Datshin"><span class="hire-t"><span>HIRE ME</span><span aria-hidden="true">HIRE ME</span></span></a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mmenu"><span class="sr">Open menu</span><i></i><i></i></button>
</header>
<div class="mmenu" id="mmenu" hidden>
  <nav aria-label="Mobile">
    ${home ? "" : `<a href="/" class="mm-l"><span class="mm-n">00</span>HOME</a>`}
    ${navLinks(home).map((l, i) => `<a href="${esc(l.href)}" class="mm-l"${l.dl ? " download" : ""}${l.ext ? ` target="_blank" rel="noopener"` : ""}><span class="mm-n">${String(i + 1).padStart(2, "0")}</span>${esc(l.label === P.email.toUpperCase() ? "EMAIL" : l.label)}</a>`).join("\n    ")}
    <a href="mailto:${P.email}?subject=Hello%20Datshin" class="mm-l mm-hire"><span class="mm-n">06</span>HIRE ME</a>
  </nav>
  <p class="mm-foot">${esc(P.email)}<br>${esc(P.city)}</p>
</div>`;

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
        <h2 class="h40">${X.titleLines.map((l) => `<span class="exp-l">${esc(l)}</span>`).join(" ")}</h2>
        <div class="exp-body">${X.body.map((p) => `<p class="b16">${esc(p)}</p>`).join("")}</div>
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
    <div class="how-badges"><span class="tag">${esc(H.label.toUpperCase())}</span><img class="avatar" src="${H.avatar}" alt="${esc(H.avatarAlt)}" width="120" height="120"></div>
    <h2 class="how-h2"><span class="rv">${esc(H.titleA)}</span> <span class="rv">${esc(H.titleB)}</span></h2>
    <p class="how-aside">${esc(H.aside.toUpperCase())}<span class="down" aria-hidden="true">↓</span></p>
  </div>
  <ol class="how-list">${H.items.map((it) => `<li class="how-item"><div class="how-in"><h3 class="how-h"><span class="how-n">${it.n}</span>${esc(it.title)}</h3><p class="how-p">${esc(it.text.toUpperCase())}</p></div></li>`).join("")}</ol>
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
const card = (c) => `<article class="ecard"><header><h3>${esc(c.title)}</h3><span>${c.n}</span></header><div class="ec-mid"><b class="ec-stat">${esc(c.stat)}</b><span class="ec-area">${esc(c.area)}</span><span class="ec-tools">${esc(c.tools)}</span></div><p>${esc(c.text)}</p></article>`;
const erasSec = `<section class="eras" aria-label="${esc(E.label)}">
  <div class="eras-pin">
    <canvas class="space" aria-hidden="true"></canvas>
    <div class="wrapw eras-head">${sechead(E.index, E.label.toUpperCase())}</div>
    <h2 class="era-title"><span class="era-b"><span>${E.before.a}</span><span>${E.before.b}</span></span><span class="era-a"><span>${E.after.a}</span><span>${E.after.b}</span></span></h2>
    <div class="cards cards-b">${E.before.cards.map(card).join("")}</div>
    <div class="cards cards-a">${E.after.cards.map(card).join("")}</div>
  </div>
</section>`;

const XP = C.experience;
const xpList = (h, items) => items && items.length ? `<div class="xp-blk"><h4>${h}</h4><ul>${items.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>` : "";
const xpRole = (r, i) => `<li class="xp-item${r.current ? " is-current" : ""}" data-phase="${r.phase}">
      <span class="xp-dot" aria-hidden="true"></span>
      <div class="xp-row">
        <span class="xp-when">${esc(r.period.toUpperCase())}${r.current ? ` <b class="xp-now">CURRENT</b>` : ""}</span>
        <h3 class="xp-co">${esc(r.company)}</h3>
        <p class="xp-title">${esc(r.title)}</p>
        <p class="xp-where">${r.where ? esc(r.where.toUpperCase()) : `PROJECTS: ${esc(r.projectsIn.toUpperCase())}`}${r.legal ? ` <span>· ${esc(r.legal.toUpperCase())}</span>` : ""}</p>
        <p class="xp-sum">${esc(r.summary)}</p>
        <button type="button" class="xp-tog" aria-expanded="${r.current ? "true" : "false"}" aria-controls="xp-d${i}"><span class="xp-tog-t">${r.current ? "HIDE DETAILS" : "DETAILS"}</span><span class="xp-plus" aria-hidden="true"></span></button>
      </div>
      <div class="xp-more${r.current ? " open" : ""}" id="xp-d${i}"${r.current ? "" : " inert"}><div class="xp-more-in">
        ${xpList("RESPONSIBILITIES", r.duties)}
        ${xpList("PROJECTS", r.projects)}
        ${xpList("ACHIEVEMENTS", r.achievements)}
        ${r.leadership ? `<div class="xp-blk"><h4>LEADERSHIP</h4><p>${esc(r.leadership)}</p></div>` : ""}
        <ul class="xp-chips" aria-label="Tools and skills">${r.skills.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
      </div></div>
    </li>`;
const xpSec = `<section class="xp" id="experience">
  <div class="wrapw">${sechead(XP.index, XP.label.toUpperCase())}</div>
  <div class="xp-grid">
    <div class="xp-left"><div class="xp-sticky">
      <h2 class="xp-h"><span>${esc(XP.titleA)}</span><span class="dim">${esc(XP.titleB)}</span></h2>
      <p class="b16 grey xp-intro">${esc(XP.intro)}</p>
      <a class="obtn xp-cv" href="${P.cv}" download><span class="obtn-t"><span>Download CV</span><span aria-hidden="true">Download CV</span></span>${arrow}</a>
      <p class="xp-soft">${esc(XP.software)}</p>
    </div></div>
    <div class="xp-line-wrap">
      <span class="xp-line" aria-hidden="true"><i></i></span>
      <p class="xp-phase xp-phase-ai">${esc(XP.phases.ai)}</p>
      <ol class="xp-list" aria-label="Career timeline, most recent first">
    ${XP.roles.filter((r) => r.phase === "ai").map(xpRole).join("\n    ")}
      </ol>
      <p class="xp-shift"><span>${esc(XP.shift)}</span></p>
      <p class="xp-phase">${esc(XP.phases.eng)}</p>
      <ol class="xp-list" start="2" aria-label="Engineering roles">
    ${XP.roles.map((r, i) => [r, i]).filter(([r]) => r.phase === "eng").map(([r, i]) => xpRole(r, i)).join("\n    ")}
      </ol>
    </div>
  </div>
</section>`;

const W = C.work;
const dots = { A: "#ff6b2c", B: "#c4e23a", C: "#3fc6e8" };
const pnum = (i) => String(i + 1).padStart(2, "0");
const workSec = `<section class="work" id="work">
  <div class="wrapw">${sechead(W.index, W.label.toUpperCase())}</div>
  <div class="work-head"><h2 class="h64">${esc(W.title)}</h2><p class="b16 grey">${esc(W.sub)}</p><div class="hair"></div></div>
  <div class="app">
    <div class="app-img"><div class="app-img-in">${W.projects.map((p, i) => `<img src="${p.img}" alt="${esc(p.alt)}" width="1200" height="922" loading="lazy" decoding="async" class="${i ? "" : "on"}">`).join("")}</div></div>
    <aside class="app-side">
      <div class="app-top"><span>${esc(W.panel)}</span><span class="app-count">${W.projects.length}</span></div>
      <p class="tab-legend" aria-hidden="true">${Object.entries(C.categories).map(([k, label]) => `<span style="--dot:${dots[k]}"><i></i>${k} · ${esc(label.toUpperCase())}</span>`).join("")}</p>
      <div class="tabs" role="tablist" aria-label="Selected work" aria-orientation="vertical">${W.projects.map((p, i) => `<button role="tab" id="tab-${i}" aria-controls="pane-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" class="tab" style="--dot:${dots[p.cat]}"><i></i><span class="tab-n">${pnum(i)}</span><span class="tab-name">${esc(p.name)}</span><span class="tab-c">${p.cat}</span></button>`).join("")}</div>
    </aside>
    <div class="app-card"><span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
      ${W.projects.map((p, i) => `<div class="pane" role="tabpanel" id="pane-${i}" aria-labelledby="tab-${i}" ${i ? "hidden" : ""}><div class="pane-in">
        <div class="pane-meta"><span>${pnum(i)} / ${pnum(W.projects.length - 1)}</span><span>${p.cat} · ${esc(C.categories[p.cat].toUpperCase())}</span><span class="status st-${p.status}">${esc(C.statusLabel[p.status].toUpperCase())}</span></div>
        <h3>${esc(p.name)}</h3>
        <p class="pane-prob">${esc(p.problem)}</p>
        <p class="pane-txt">${esc(p.text)}</p>
        <details class="pane-more"${i === 0 ? " open" : ""}><summary>KEY FUNCTIONALITY &amp; STACK</summary>
          <ul class="pane-feat">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          ${p.note ? `<p class="pane-note">${esc(p.note)}</p>` : ""}
          <ul class="chips">${p.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </details>
        <div class="pane-links">${p.href ? `<a class="pane-link" href="${p.href}" target="_blank" rel="noopener">VIEW ON GITHUB ${arrow}</a>` : ""}${p.live ? `<a class="pane-link" href="${p.live}" target="_blank" rel="noopener">VISIT WEBSITE ${arrow}</a>` : ""}${!p.href && !p.live ? `<span class="pane-priv">${p.cat === "C" ? "PRIVATE REPOSITORY" : "NO PUBLIC REPOSITORY"}</span>` : ""}</div>
      </div></div>`).join("")}
    </div>
  </div>
</section>`;

const R = C.rules;
let peopleAll = [];
try { peopleAll = JSON.parse(readFileSync("content/people-credits.json", "utf8")); } catch {}
const initials = (n) => (n === "Thalapathy Vijay" ? "V" : n.split(/\s+/).map((w) => w[0]).slice(0, 2).join(""));
const rulesSec = `<section class="rules">
  <div class="rmarq" aria-hidden="true"><div class="rmarq-t">${Array.from({ length: 8 }, () => `<span>${R.marquee}</span><i></i>`).join("")}</div></div>
  <h2 class="sr">${esc(R.label)}</h2>
  <p class="rules-intro">${R.introLines.map((l) => `<span>${esc(l)}</span>`).join("")}<small>${esc(R.note)} <a href="/credits">Image credits</a></small></p>
  <div class="hair"></div>
  <div class="wrapw rules-head">${sechead(R.index, R.label.toUpperCase())}</div>
  <div class="rules-glow" aria-hidden="true"></div>
  <div class="rules-panel"><ol class="rules-list">${R.list.map((r, i) => {
    const n = String(i + 1).padStart(2, "0");
    const img = existsSync(`public/people/rule-${n}.webp`) ? `/people/rule-${n}.webp` : "";
    const pc = peopleAll.find((c) => c.file === `rule-${n}.webp`);
    return `<li tabindex="0" aria-describedby="rp-${n}"${img ? ` data-img="${img}" data-pos="${esc((pc && pc.focus) || "50% 22%")}" data-zoom="${(pc && pc.zoom) || 1}"` : ""} data-p="${esc(r.p.toUpperCase())}" data-r="${esc(r.r.toUpperCase())}" data-i="${esc(initials(r.p))}"><span>${String(i + 1).padStart(3, "0")}.</span><span>${esc(r.t)}</span><span class="sr" id="rp-${n}">Inspired by ${esc(r.p)}, ${esc(r.r)}.</span></li>`;
  }).join("")}</ol></div>
  <div class="rcards" aria-hidden="true"></div>
</section>`;

const S = C.story;
const storySec = `<section class="story">
  <div class="story-glow" aria-hidden="true"></div>
  <div class="story-panel">
    <div class="story-bg" aria-hidden="true"><img class="smoke-still" src="/media/smoke-still.webp" alt="" width="1600" height="1000" loading="lazy"><canvas class="smoke"></canvas><span class="smoke-veil"></span></div>
    <div class="wrapw">${sechead(S.index, "STORY")}</div>
    <h2 class="story-title">${S.titleLines.map((l) => `<span>${esc(l)}</span>`).join(" ")}</h2>
    <div class="story-card"><span class="story-light" aria-hidden="true"></span>${S.paras.map((p) => `<p>${esc(p)}</p>`).join("")}<p class="story-close">${esc(S.closing)}</p><p class="story-sig"><span aria-hidden="true">—</span> ${esc(S.signature)}</p></div>
  </div>
</section>`;

const footBlock = (home) => `<div class="sign">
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
      <a href="${home ? "#experience" : "/#experience"}">EXPERIENCE</a>
      <a href="${P.certifications}">CERTIFICATIONS</a>
      <a href="${P.cv}" download>DOWNLOAD CV</a>
      <a href="/credits">IMAGE CREDITS</a>
      <a href="${home ? "#top" : "#main"}" class="totop">BACK TO TOP ↑</a>
    </div>
    <div class="giant" aria-hidden="true"><span>${esc(C.footer.wordmark)}</span></div>
  </footer>`;

const F = C.faq;
const faqSec = `<section class="faq" id="contact">
  <div class="faq-panel">
    <div class="wrapw">${sechead(F.index, F.label.toUpperCase(), "dark")}</div>
    <div class="wrap faq-grid">
      <h2 class="h64 faq-title"><span>${esc(F.titleA)}</span><span>${esc(F.titleB)}</span></h2>
      <div class="faq-items">${F.items.map((it, i) => `<div class="faq-item"><span class="faq-n">${String(i + 1).padStart(3, "0")}</span><h3>${esc(it.q)}</h3>${it.html ? (it.html.startsWith("<ul") ? it.html : `<p>${it.html}</p>`) : `<p>${esc(it.a)}</p>`}</div>`).join("")}</div>
    </div>
  </div>
  ${footBlock(true)}
</section>`;

const title = `${P.name} | AI Evaluation & Engineering Technology, Helsinki`;
const page = `${head(title, P.description)}
<body>
<a class="skip" href="#main">Skip to content</a>
${header(true)}
<main id="main">
${heroSec}
${aboutSec}
${expertiseSec}
${howSec}
${profileSec}
${erasSec}
${xpSec}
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
${header(false)}
<main id="main" class="nf-main"><p class="mono12">ERROR 404</p><h1 class="h88">This page isn't on the drawing.</h1>${btn({ label: "Back to home", href: "/" })}</main>
</body>
</html>
`;
writeFileSync("404.html", nf.replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"'));


// ---------- /certifications
const Kc = K.certs;
const certCard = (c, i) => `<article class="cc" data-tags="${esc(c.tags.join("|"))}">
  <div class="cc-thumb">${c.file ? `<button type="button" class="cc-open" data-i="${i}" aria-label="View certificate: ${esc(c.title)}"><img src="/certs/${c.file}-sm.webp" alt="${esc(c.title)}, ${esc(c.issuer)} (sanitised copy)" width="640" height="480" loading="lazy" decoding="async"></button>` : `<div class="cc-ph"><span>${esc(c.type.toUpperCase())}</span><b>${esc(c.issuer)}</b></div>`}</div>
  <div class="cc-body">
    <div class="cc-meta"><span>${esc(c.type.toUpperCase())}</span><span>${esc(c.date.toUpperCase())}</span></div>
    <h3>${esc(c.title)}</h3>
    <p class="cc-iss">${esc(c.issuer)}</p>
    ${c.credits ? `<p class="cc-cred">${esc(c.credits)}</p>` : ""}
    <ul class="chips">${c.skills.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <div class="cc-act">${c.file ? `<button type="button" class="cc-btn cc-open" data-i="${i}">VIEW</button>` : ""}${c.verify ? `<a class="cc-btn" href="${esc(c.verify)}" target="_blank" rel="noopener">VERIFY ${arrow}</a>` : ""}${c.status ? `<span class="cc-note">${esc(c.status.toUpperCase())}</span>` : ""}${c.missing ? `<span class="cc-note">${esc(c.missing.toUpperCase())}</span>` : ""}</div>
  </div>
</article>`;
const certPage = `${head(`Certifications & Badges | ${P.name}`, "Certificates, badges and academic credentials earned by Datshin Abinanth Raj, with verification links where the issuer provides them.", "/certifications", "/src/certs.js")}
<body class="certs-page">
<a class="skip" href="#main">Skip to content</a>
${header(false)}
<main id="main">
  <section class="ch">
    <div class="wrapw">${sechead("01", "CERTIFICATIONS & BADGES", "", "02")}</div>
    <h1 class="ch-title"><span>Always learning.</span><span class="dim">Always building.</span></h1>
    <p class="ch-intro">Engineering taught me precision. Artificial intelligence inspires me to keep exploring what's possible.</p>
    <p class="ch-intro">My academic qualifications, certifications and continuous learning reflect my commitment to growth across engineering, AI, digital technology and professional development.</p>
    <p class="ch-fine">Course certificates are listed as such; none is a proctored professional exam. Copies are shown with signatures and private QR codes blurred. VERIFY opens the link printed on the certificate.</p>
  </section>
  <section class="cgrid-wrap" aria-labelledby="cred-h">
    <h2 class="sr" id="cred-h">Credentials</h2>
    <div class="cfilters" role="group" aria-label="Filter credentials">${K.filters.map((f, i) => `<button type="button" class="cf" aria-pressed="${i === 0}" data-f="${esc(f)}">${esc(f)}</button>`).join("")}</div>
    <p class="ccount" aria-live="polite"><span>${Kc.length}</span> CREDENTIALS</p>
    <div class="cgrid">${Kc.map(certCard).join("")}</div>
  </section>
  <section class="cstack" aria-labelledby="stack-h">
    <div class="wrapw">${sechead("02", "TOOLS I WORK WITH", "", "02")}</div>
    <h2 class="h48 cstack-h" id="stack-h">Tools I've used in real work.</h2>
    <p class="b16 grey cstack-p">Grouped by where I use them. No skill bars: ask me about any of them.</p>
    <div class="cstack-g">${K.stack.map((g) => `<div class="sg"><h3>${esc(g.group.toUpperCase())}</h3><ul class="chips">${g.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>${g.note ? `<p class="sg-note">${esc(g.note)}</p>` : ""}</div>`).join("")}</div>
  </section>
  <div class="lb" hidden role="dialog" aria-modal="true" aria-label="Certificate viewer">
    <div class="lb-bar"><span class="lb-t"></span><span class="lb-c"></span><button type="button" class="lb-z" aria-label="Zoom">ZOOM +</button><button type="button" class="lb-x" aria-label="Close">CLOSE ✕</button></div>
    <div class="lb-stage"><img alt="" class="lb-img"></div>
    <button type="button" class="lb-p" aria-label="Previous certificate">←</button><button type="button" class="lb-n" aria-label="Next certificate">→</button>
  </div>
  <script type="application/json" id="cdata">${JSON.stringify(Kc.filter((c) => c.file).map((c) => ({ i: Kc.indexOf(c), t: c.title, iss: c.issuer, f: c.file })))}</script>
  <section class="faq cert-foot">${footBlock(false)}</section>
</main>
</body>
</html>
`;
writeFileSync("certifications.html", certPage);

// ---------- /credits (paintings, plus role-model photos when their files and credits are present)
let people = [];
try { people = JSON.parse(readFileSync("content/people-credits.json", "utf8")).filter((c) => existsSync(`public/people/${c.file}`)); } catch {}
const commons = (t) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(t.replace(/ /g, "_"))}`;
const creditsPage = `${head(`Image credits | ${P.name}`, "Sources and licences for the images used on datshinabinanth.com.", "/credits", "/src/certs.js")}
<body class="certs-page">
<a class="skip" href="#main">Skip to content</a>
${header(false)}
<main id="main">
  <section class="ch">
    <div class="wrapw">${sechead("01", "IMAGE CREDITS", "", "01")}</div>
    <h1 class="ch-title"><span>Image credits.</span></h1>
    <p class="ch-intro">Paintings are public domain, via Wikimedia Commons. They are cropped, resized and converted to WebP. Certificate copies are my own, with signatures and private QR codes blurred.</p>
    <ul class="cred-list">${art.filter((a) => a.id !== "story").map((a) => { const [t, by] = a.caption.split(" // "); return `<li><b>${esc(t)}</b><span>${esc(by)}</span><span>Public domain</span><a href="${commons(a.title)}" target="_blank" rel="noopener">SOURCE ${arrow}</a></li>`; }).join("")}</ul>
    ${people.length ? `<h2 class="h48 cstack-h">Role-model photographs</h2><p class="ch-fine">${esc(C.rules.note)} Photos are shown in black and white and cropped; adaptations are shared under the same licence where it requires that.</p>
    <ul class="cred-list">${people.map((c) => `<li><b>${esc(c.rule)} · ${esc(c.person)}</b><span>${esc(c.credit)}</span><a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a><a href="${esc(c.source)}" target="_blank" rel="noopener">SOURCE ${arrow}</a>${c.modifications ? `<span>${esc(c.modifications)}</span>` : ""}</li>`).join("")}</ul>` : ""}
  </section>
  <section class="faq cert-foot">${footBlock(false)}</section>
</main>
</body>
</html>
`;
writeFileSync("credits.html", creditsPage);

mkdirSync("public", { recursive: true });
writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${P.site}/</loc><changefreq>monthly</changefreq></url><url><loc>${P.site}/certifications</loc><changefreq>monthly</changefreq></url><url><loc>${P.site}/credits</loc><changefreq>yearly</changefreq></url></urlset>
`);
console.log("pages built");
