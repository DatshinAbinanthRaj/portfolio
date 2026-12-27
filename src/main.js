import "./style.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { space, terrain } from "./fx.js";
import { initMenu } from "./nav.js";
import { initSmoke } from "./smoke.js";
import { initExperience } from "./experience.js";
initMenu();

gsap.registerPlugin(ScrollTrigger);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = matchMedia("(max-width: 809px)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const root = document.documentElement;

// ---------- smooth scroll
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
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

// ---------- GPU check: 3D scenes only run on hardware GPUs; otherwise posters / 2D canvases stay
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
const gpu = !reduced && hasGPU();
const idle = (fn, timeout = 1500) => ("requestIdleCallback" in window ? requestIdleCallback(fn, { timeout }) : setTimeout(fn, 300));
// yield to the main thread between setup chunks so no single task blocks input
const pause = () => ("scheduler" in window && scheduler.yield ? scheduler.yield() : new Promise((r) => setTimeout(r, 0)));
const afterLoad = (fn) => (document.readyState === "complete" ? idle(fn) : addEventListener("load", () => idle(fn), { once: true }));

const heroVideo = $(".hero-video");
if (heroVideo) {
  if (reduced) { heroVideo.removeAttribute("autoplay"); heroVideo.pause(); }
  // pause the loop while the hero is off screen
  new IntersectionObserver(([e]) => { if (reduced) return; e.isIntersecting ? heroVideo.play().catch(() => {}) : heroVideo.pause(); }).observe(heroVideo);
}

// ---------- hero intro
if (!reduced && $(".hero")) {
  gsap.set(".hl-i", { yPercent: 105 });
  gsap.set(".hero-stage", { opacity: 0, y: -40 });
  gsap.set(".partners", { opacity: 0 });
  document.fonts.ready.then(() => gsap.timeline({ defaults: { ease: "expo.out" } })
    .to(".hero-stage", { opacity: 1, y: 0, duration: 2.2 }, 0)
    .to(".hl-i", { yPercent: 0, duration: 1.5, stagger: 0.12 }, 0.25)
    .to(".partners", { opacity: 1, duration: 1.2 }, 0.9));
  gsap.to(".hero-stage", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-title", { yPercent: -30, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
}

async function below() {
  // ---------- section rules draw in
  $$(".sechead").forEach((h) => {
    if (reduced) return;
    gsap.fromTo(h, { "--line": 0 }, { "--line": 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 92%", once: true } });
    gsap.from(h.children, { opacity: 0, y: 8, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 92%", once: true } });
  });

  await pause();
  // ---------- words come into focus as you scroll (about text, expertise list)
  const focusWords = (container, start, end, trigger) => {
    const w = container ? $$(".w", container) : [];
    if (!w.length || reduced) return;
    const n = w.length;
    const apply = (p) => {
      const f = p * (n + 5) - 2;
      w.forEach((el, i) => {
        const k = clamp((f - i) / 4);
        el.style.setProperty("--b", `${((1 - k) * 7).toFixed(2)}px`);
        el.style.setProperty("--o", (0.25 + k * 0.75).toFixed(3));
      });
    };
    apply(0);
    ScrollTrigger.create({ trigger: trigger || container, start, end, scrub: true, invalidateOnRefresh: true, onUpdate: (st) => apply(st.progress) });
  };
  if ($(".about-pin")) {
    const pin = $(".about-pin"), inn = $(".about-in");
    // reveal while the text is pinned (same scroll range as the reference)
    focusWords($(".about-t"), () => `top+=${parseFloat(getComputedStyle(pin).paddingTop) - parseFloat(getComputedStyle(inn).top) - 120} top`, () => `bottom-=${inn.offsetHeight + 150} top`, pin);
  }
  focusWords($(".exp-list"), "top 85%", "bottom 55%");

  await pause();
  // ---------- backgrounds
  const tc = $(".terrain"), t3 = $(".terrain3d"), dc = $(".drips"), hc = $(".how-canvas");
  if (gpu) {
    import("./bg3d.js").then(({ initTerrain, initHow }) => {
      try { initTerrain(t3, { still: reduced }); $(".expertise").classList.add("live-terrain"); } catch (e) { terrain(tc, reduced); }
      try { initHow(hc, { still: reduced, mobile }); $(".how").classList.add("live-how"); } catch (e) { /* poster stays */ }
    });
  } else {
    if (tc) terrain(tc, reduced);
  }

  await pause();
  // ---------- how I work: heading reveal, item band turns red at the centre
  if (!reduced) {
    gsap.from(".how-badges > *", { opacity: 0, scale: 0.6, duration: 1, stagger: 0.08, ease: "back.out(2)", scrollTrigger: { trigger: ".how-title", start: "top 80%" } });
    gsap.from(".how-h2 .rv", { yPercent: 40, opacity: 0, duration: 1.4, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".how-title", start: "top 80%" } });
    gsap.from(".how-aside", { opacity: 0, duration: 1.2, delay: 0.3, scrollTrigger: { trigger: ".how-title", start: "top 80%" } });
  }
  $$(".how-item").forEach((it) => ScrollTrigger.create({ trigger: it, start: "top 50%", end: "bottom 50%", toggleClass: { targets: it, className: "on" } }));

  await pause();
  // ---------- profile
  if (!reduced) {
    $$(".prof-left > *").forEach((el, i) => gsap.from(el, { opacity: 0, y: 24, duration: 1.2, ease: "expo.out", delay: i * 0.06, scrollTrigger: { trigger: ".prof-left", start: "top 85%" } }));
    gsap.from(".prof-frame", { opacity: 0, y: 80, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".prof-frame", start: "top 92%" } });
    gsap.fromTo(".prof-screen img", { "--s": 1.14 }, { "--s": 1, ease: "none", scrollTrigger: { trigger: ".prof-frame", start: "top bottom", end: "bottom top", scrub: true } });
  }

  await pause();
  // ---------- before / after AI: pinned starfield, glass cards drift past the title, then warp
  const erasEl = $(".eras");
  if (erasEl) {
    const sp = space($(".space"), reduced);
    const vh = () => innerHeight, vw = () => innerWidth;
    const layoutB = mobile ? [[0.5, -2], [0.5, 2], [0.5, -3], [0.5, 1.5]] : [[0.3, -1.5], [0.5, -4], [0.68, -7], [0.42, 3]];
    const layoutA = mobile ? [[0.5, 2], [0.5, -2], [0.5, 2], [0.5, -1.5]] : [[0.38, -1], [0.7, 1.5], [0.3, 2], [0.6, -2.5]];
    const cardsB = $$(".cards-b .ecard"), cardsA = $$(".cards-a .ecard");
    const place = (cards, layout) => cards.forEach((c, i) => gsap.set(c, { left: () => vw() * layout[i][0] - c.offsetWidth / 2, top: 0, rotation: layout[i][1], y: () => vh() * 1.1 }));
    place(cardsB, layoutB); place(cardsA, layoutA);
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: erasEl, start: "top top", end: "bottom bottom", scrub: reduced ? false : 0.6, invalidateOnRefresh: true } });
    tl.fromTo(".era-b", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.05 }, 0);
    const run = (cards, t0) => cards.forEach((c, i) => tl.fromTo(c, { y: () => vh() * 1.1 }, { y: () => -c.offsetHeight - vh() * 0.15, duration: 0.3 }, t0 + i * (mobile ? 0.12 : 0.08)));
    run(cardsB, 0.04);
    tl.to(".era-b", { opacity: 0, duration: 0.04 }, 0.47)
      .fromTo(".era-a", { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.05 }, 0.48)
      .to({ v: 0 }, { v: 1, duration: 0.06, onUpdate() { sp.setWarp(this.targets()[0].v); } }, 0.46);
    run(cardsA, 0.53);
    tl.to({}, { duration: 0.02 }, 0.98);
  }

  await pause();
  // ---------- selected work tabs (card + painting change together)
  const tabs = $$(".tab"), panes = $$(".pane"), imgs = $$(".app-img-in img");
  const select = (i, focus) => {
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
    panes.forEach((p, k) => (p.hidden = k !== i));
    imgs.forEach((im, k) => im.classList.toggle("on", k === i));
    if (focus) tabs[i].focus();
  };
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
    gsap.from(".app > *", { opacity: 0, y: 50, duration: 1.3, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".app", start: "top 88%" } });
  }

  await pause();
  // ---------- work rules: marquee + painting cards that follow the cursor
  const rm = $(".rmarq-t");
  if (rm && !reduced) gsap.fromTo(rm, { xPercent: 0 }, { xPercent: -30, ease: "none", scrollTrigger: { trigger: ".rules", start: "top bottom", end: "bottom top", scrub: true } });
  initRuleCards();

  await pause();
  initExperience({ gsap, ScrollTrigger, reduced });
  // ---------- story
  initSmoke(document.querySelector(".story-bg canvas.smoke"), { reduced });
  if (!reduced && $(".story")) {
    gsap.from(".story-title > span", { opacity: 0, y: 40, duration: 1.4, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".story-title", start: "top 85%" } });
    gsap.from(".story-card", { opacity: 0, y: 80, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".story-card", start: "top 92%" } });
  }

  await pause();
  // ---------- faq + footer
  if (!reduced && $(".faq")) {
    gsap.from(".faq-title > span", { opacity: 0, y: 40, duration: 1.4, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".faq-title", start: "top 85%" } });
    gsap.from(".faq-item", { opacity: 0, y: 30, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".faq-items", start: "top 85%" } });
    gsap.fromTo(".giant span", { "--gy": "30%" }, { "--gy": "0%", ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "bottom bottom", scrub: true } });
  }
  ScrollTrigger.refresh();
}

function initRuleCards() {
  const list = $(".rules-list"), layer = $(".rcards");
  if (!list || !layer) return;
  const rows = $$("li", list);
  let loaded = false;
  const preload = () => { if (loaded) return; loaded = true; rows.forEach((li) => { if (!li.dataset.img) return; const im = new Image(); im.decoding = "async"; im.src = li.dataset.img; }); };
  new IntersectionObserver(([e]) => e.isIntersecting && preload(), { rootMargin: "1200px 0px" }).observe(list);

  let current = null, target = { x: 0, y: 0 }, pos = { x: 0, y: 0 }, raf = 0, activeRow = null, hideTimer = 0;
  const make = (li) => {
    const f = document.createElement("figure");
    f.className = "rcard";
    const mono = `<span class="rc-mono">${li.dataset.i}</span>`;
    f.innerHTML = `${li.dataset.img ? `<span class="rc-ph"><img src="${li.dataset.img}" alt="" width="104" height="146" decoding="async" style="object-position:${li.dataset.pos || "50% 22%"};transform-origin:${li.dataset.pos || "50% 22%"};transform:scale(${li.dataset.zoom || 1})"></span>` : mono}<figcaption><b>${li.dataset.p}</b>${li.dataset.r}<em>// INSPIRED BY</em></figcaption>`;
    const im = f.querySelector("img");
    if (im) im.addEventListener("error", () => im.parentNode.replaceWith(Object.assign(document.createElement("span"), { className: "rc-mono", textContent: li.dataset.i })), { once: true });
    f.dataset.r = (-8 + Math.random() * 3 - 1.5).toFixed(1);
    layer.appendChild(f);
    return f;
  };
  const place = (f, x, y) => { x = Math.max(8, Math.min(x, innerWidth - (f.offsetWidth || 240) - 18)); y = Math.max(8, Math.min(y, innerHeight - (f.offsetHeight || 160) - 8)); const tilt = Math.max(-9, Math.min(9, (target.x - pos.x) * 0.12)); f.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${(+f.dataset.r + tilt).toFixed(2)}deg)`; };
  const retire = (f) => { if (!f) return; if (reduced) { f.remove(); return; } gsap.to(f, { opacity: 0, scale: 0.85, duration: 0.45, ease: "power2.out", onComplete: () => f.remove() }); };
  const tick = () => {
    raf = 0;
    if (!current) return;
    const k = reduced ? 1 : 0.18; pos.x += (target.x - pos.x) * k; pos.y += (target.y - pos.y) * k;
    place(current, pos.x, pos.y);
    if (Math.abs(target.x - pos.x) > 0.3 || Math.abs(target.y - pos.y) > 0.3) raf = requestAnimationFrame(tick);
  };
  const show = (li, x, y, snap) => {
    rows.forEach((r) => r.classList.toggle("on", r === li));
    if (activeRow === li && current) { target = { x, y }; if (!raf) raf = requestAnimationFrame(tick); return; }
    activeRow = li;
    retire(current);
    current = make(li);
    if (snap || !pos.x) pos = { x, y };
    target = { x, y };
    place(current, pos.x, pos.y);
    if (reduced) { current.style.opacity = 1; pos = { x, y }; } else gsap.fromTo(current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" });
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const hide = () => { rows.forEach((r) => r.classList.remove("on")); retire(current); current = null; activeRow = null; };

  if (finePointer) {
    let last = null;
    list.addEventListener("pointermove", (e) => {
      last = { x: e.clientX, y: e.clientY };
      const li = e.target.closest("li");
      if (li) show(li, e.clientX + 24, e.clientY - 176);
    });
    list.addEventListener("pointerleave", () => { last = null; hide(); });
    // scrolling under a still pointer: follow whichever row is now beneath it
    addEventListener("scroll", () => {
      if (!last || !current) return;
      const el = document.elementFromPoint(last.x, last.y), li = el && el.closest(".rules-list li");
      li ? show(li, last.x + 24, last.y - 176) : hide();
    }, { passive: true });
  } else {
    rows.forEach((li) => li.addEventListener("click", () => {
      const r = li.getBoundingClientRect();
      if (activeRow === li && current) { hide(); return; }
      show(li, Math.min(innerWidth - 180, Math.max(10, r.left + r.width * 0.45)), Math.max(10, r.top - 250), true);
      clearTimeout(hideTimer); hideTimer = setTimeout(hide, 4000);
    }));
    addEventListener("scroll", () => current && hide(), { passive: true });
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape" && current) hide(); });
  if (!finePointer) document.addEventListener("click", (e) => { if (current && !e.target.closest(".rules-list li")) hide(); });
  rows.forEach((li) => {
    li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const r = li.getBoundingClientRect(); show(li, Math.min(innerWidth - 240, r.left + Math.min(r.width, 900) * 0.6), r.top - 120, true); } });
    li.addEventListener("focus", () => { if (li.matches(":focus-visible")) { const r = li.getBoundingClientRect(); show(li, Math.min(innerWidth - 240, r.left + Math.min(r.width, 900) * 0.6), r.top - 120, true); } });
    li.addEventListener("blur", () => setTimeout(() => { if (!list.contains(document.activeElement)) hide(); }, 0));
  });
}

idle(below, 700);
addEventListener("load", () => ScrollTrigger.refresh());
