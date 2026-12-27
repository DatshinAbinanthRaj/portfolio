import "./style.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { terrain, drips, space } from "./fx.js";

gsap.registerPlugin(ScrollTrigger);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = matchMedia("(max-width: 809px)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// ---------- smooth scroll
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  const id = a.getAttribute("href");
  const el = id === "#top" ? document.body : $(id);
  if (!el) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(id === "#top" ? 0 : el, { duration: 1.6 });
  else (id === "#top" ? scrollTo({ top: 0 }) : el.scrollIntoView());
  if (id !== "#top") el.setAttribute("tabindex", "-1"), el.focus({ preventScroll: true });
}));

// ---------- hero 3D (loaded after first paint)
const heroCanvas = $(".hero-canvas");
function hasGPU() {
  if (/[?&]force3d/.test(location.search)) return true;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch (e) { return false; }
}
// Without a hardware GPU (or with reduced motion) the pre-rendered poster stays; otherwise the live scene replaces it.
if (heroCanvas && !reduced && hasGPU()) {
  const start = () => import("./hero3d.js").then(({ initHero }) => { const r = initHero(heroCanvas, { mobile, reduced }); if (r) document.documentElement.classList.add("live3d"); });
  const idle = () => (("requestIdleCallback" in window) ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 400));
  document.readyState === "complete" ? idle() : addEventListener("load", idle, { once: true });
}

// ---------- hero intro
if (!reduced && $(".hero")) {
  gsap.set(".hl-i", { yPercent: 105 });
  gsap.set(".hero-stage", { opacity: 0, y: -40 });
  gsap.set(".partners", { opacity: 0 });
  const go = () => {
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .to(".hero-stage", { opacity: 1, y: 0, duration: 2.2 }, 0)
      .to(".hl-i", { yPercent: 0, duration: 1.5, stagger: 0.12 }, 0.25)
      .to(".partners", { opacity: 1, duration: 1.2 }, 0.9);
  };
  document.fonts.ready.then(go);
  gsap.to(".hero-stage", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-title", { yPercent: -30, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
}

function below() {
// ---------- section rules draw in
$$(".sechead").forEach((h) => {
  if (reduced) return;
  gsap.fromTo(h, { "--line": 0 }, { "--line": 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 92%", once: true } });
  gsap.from(h.children, { opacity: 0, y: 8, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 90%" } });
});

// ---------- about: words come into focus with scroll
const aboutWords = $$(".about-t .w");
if (aboutWords.length && !reduced) {
  const n = aboutWords.length;
  ScrollTrigger.create({
    trigger: ".about-panel", start: "top 75%", end: "bottom 85%", scrub: true,
    onUpdate: (st) => {
      const f = st.progress * (n + 6) - 2;
      aboutWords.forEach((w, i) => {
        const k = clamp((f - i) / 5);
        w.style.setProperty("--b", `${(1 - k) * 6}px`);
        w.style.setProperty("--o", (0.22 + k * 0.78).toFixed(3));
      });
    },
  });
}

// ---------- expertise list: focus follows the viewport centre
const expItems = $$(".exp-list li");
function focusList() {
  const mid = innerHeight * 0.45;
  expItems.forEach((li) => {
    const r = li.getBoundingClientRect();
    const d = Math.abs(r.top + r.height / 2 - mid) / innerHeight;
    const k = clamp(1 - d * 2.4);
    li.style.setProperty("--o", (0.12 + k * 0.88).toFixed(3));
    li.style.setProperty("--b", reduced ? "0px" : `${((1 - k) * 4).toFixed(2)}px`);
  });
}
if (expItems.length) { ScrollTrigger.create({ trigger: ".exp-list", start: "top bottom", end: "bottom top", onUpdate: focusList }); focusList(); }

// ---------- canvases
const tc = $(".terrain"); if (tc) terrain(tc, reduced);
const dc = $(".drips"); if (dc) drips(dc, reduced);

// ---------- how I work: titles rise, items light up at centre
if (!reduced) {
  $$(".how-title .rv").forEach((el, i) => gsap.from(el, { yPercent: 60, opacity: 0, duration: 1.4, ease: "expo.out", delay: i * 0.1, scrollTrigger: { trigger: ".how-title", start: "top 80%" } }));
  gsap.from(".how-title .tag, .how-title .avatar, .how-aside", { opacity: 0, scale: 0.8, duration: 1, stagger: 0.08, ease: "back.out(2)", scrollTrigger: { trigger: ".how-title", start: "top 80%" } });
}
$$(".how-item").forEach((it) => ScrollTrigger.create({ trigger: it, start: "top 58%", end: "bottom 42%", toggleClass: { targets: it, className: "on" } }));

// ---------- profile
if (!reduced) {
  $$(".prof-left > *").forEach((el, i) => gsap.from(el, { opacity: 0, y: 24, duration: 1.2, ease: "expo.out", delay: i * 0.06, scrollTrigger: { trigger: ".prof-left", start: "top 85%" } }));
  gsap.from(".prof-frame", { opacity: 0, y: 80, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".prof-frame", start: "top 90%" } });
  gsap.fromTo(".prof-screen img", { "--s": 1.18 }, { "--s": 1, ease: "none", scrollTrigger: { trigger: ".prof-frame", start: "top bottom", end: "bottom top", scrub: true } });
}

// ---------- eras: pinned starfield, cards drift past the title, then warp
const erasEl = $(".eras");
if (erasEl) {
  const sp = space($(".space"), reduced);
  const vh = () => innerHeight;
  const vw = () => innerWidth;
  const layoutB = mobile ? [[0.5, -2], [0.5, 2], [0.5, -3]] : [[0.35, -2], [0.485, 2.5], [0.65, -8]];
  const layoutA = mobile ? [[0.5, 2], [0.5, -2], [0.5, 2]] : [[0.39, -1], [0.73, 1.5], [0.26, 2]];
  const cardsB = $$(".cards-b .ecard"), cardsA = $$(".cards-a .ecard");
  const place = (cards, layout) => cards.forEach((c, i) => gsap.set(c, { left: () => vw() * layout[i][0] - c.offsetWidth / 2, top: 0, rotation: layout[i][1], y: () => vh() * 1.1 }));
  place(cardsB, layoutB); place(cardsA, layoutA);
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: erasEl, start: "top top", end: "bottom bottom", scrub: reduced ? false : 0.6, invalidateOnRefresh: true } });
  tl.fromTo(".era-b", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.05 }, 0);
  const run = (cards, t0) => cards.forEach((c, i) => tl.fromTo(c, { y: () => vh() * 1.1 }, { y: () => -c.offsetHeight - vh() * 0.15, duration: 0.3 }, t0 + i * (mobile ? 0.12 : 0.07)));
  run(cardsB, 0.04);
  tl.to(".era-b", { opacity: 0, duration: 0.04 }, 0.47)
    .fromTo(".era-a", { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.05 }, 0.48)
    .to({ v: 0 }, { v: 1, duration: 0.06, onUpdate() { sp.setWarp(this.targets()[0].v); } }, 0.46);
  run(cardsA, 0.53);
  tl.to({}, { duration: 0.02 }, 0.98);
  if (reduced) { cardsB.concat(cardsA).forEach((c) => c.style.position = "relative"); }
}

// ---------- work tabs
const tabs = $$(".tab"), panes = $$(".pane");
function select(i, focus) {
  tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
  panes.forEach((p, k) => (p.hidden = k !== i));
  if (focus) tabs[i].focus();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => select(i));
  t.addEventListener("keydown", (e) => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); select((i + k + tabs.length) % tabs.length, true); }
    if (e.key === "Home") { e.preventDefault(); select(0, true); }
    if (e.key === "End") { e.preventDefault(); select(tabs.length - 1, true); }
  });
});
if (!reduced && $(".work")) {
  gsap.from(".work-head > *", { opacity: 0, y: 30, duration: 1.3, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".work-head", start: "top 80%" } });
  gsap.from(".app", { opacity: 0, y: 60, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".app", start: "top 88%" } });
}

// ---------- rules: marquee moves with scroll, rows light up
const rm = $(".rmarq-t");
if (rm && !reduced) gsap.fromTo(rm, { xPercent: 0 }, { xPercent: -30, ease: "none", scrollTrigger: { trigger: ".rules", start: "top bottom", end: "bottom top", scrub: true } });
$$(".rules-list li").forEach((li) => ScrollTrigger.create({ trigger: li, start: "top 72%", onEnter: () => li.classList.add("on"), onLeaveBack: () => li.classList.remove("on") }));

// ---------- story
if (!reduced && $(".story")) {
  gsap.fromTo(".story-bg img", { "--y": "-8%" }, { "--y": "0%", ease: "none", scrollTrigger: { trigger: ".story-panel", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".story-title", { opacity: 0, y: 40, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".story-title", start: "top 85%" } });
  gsap.from(".story-card", { opacity: 0, y: 80, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".story-card", start: "top 90%" } });
}

// ---------- faq + footer
if (!reduced && $(".faq")) {
  gsap.from(".faq-title > span", { opacity: 0, y: 40, duration: 1.4, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".faq-title", start: "top 85%" } });
  gsap.from(".faq-item", { opacity: 0, y: 30, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".faq-items", start: "top 85%" } });
  gsap.fromTo(".giant span", { "--gy": "40%" }, { "--gy": "6%", ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "bottom bottom", scrub: true } });
}

ScrollTrigger.refresh();
}
const idleRun = (fn) => ("requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 700 }) : setTimeout(fn, 200));
idleRun(below);
addEventListener("load", () => ScrollTrigger.refresh());
