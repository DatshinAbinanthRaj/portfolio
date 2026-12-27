import "./style.css";
import { initMenu } from "./nav.js";
initMenu();

if (document.getElementById("cdata")) {

// filters
const cards = [...document.querySelectorAll(".cc")], fbtn = [...document.querySelectorAll(".cf")], count = document.querySelector(".ccount span");
fbtn.forEach((b) => b.addEventListener("click", () => {
  fbtn.forEach((x) => x.setAttribute("aria-pressed", x === b));
  const f = b.dataset.f;
  let n = 0;
  cards.forEach((c) => { const on = f === "ALL" || c.dataset.tags.split("|").includes(f); c.hidden = !on; n += on; });
  count.textContent = n;
}));

// lightbox: prev / next among visible certificates, zoom, keyboard, Escape
const data = JSON.parse(document.getElementById("cdata").textContent);
const lb = document.querySelector(".lb"), img = lb.querySelector(".lb-img"), t = lb.querySelector(".lb-t"), c = lb.querySelector(".lb-c");
let cur = 0, opener = null;
const visible = () => data.filter((d) => !cards[d.i].hidden);
const show = (k) => {
  const v = visible(); if (!v.length) return;
  cur = (k + v.length) % v.length; const d = v[cur];
  lb.classList.remove("zoom");
  img.src = `/certs/${d.f}.webp`; img.alt = `${d.t}, ${d.iss} (sanitised copy)`;
  t.textContent = `${d.t} · ${d.iss}`; c.textContent = `${cur + 1} / ${v.length}`;
};
const open = (i, el) => { opener = el; lb.hidden = false; document.documentElement.classList.add("menu-open"); show(visible().findIndex((d) => d.i === i)); lb.querySelector(".lb-x").focus(); };
const close = () => { lb.hidden = true; document.documentElement.classList.remove("menu-open"); opener?.focus(); };
document.querySelectorAll(".cc-open").forEach((b) => b.addEventListener("click", () => open(+b.dataset.i, b)));
lb.querySelector(".lb-x").addEventListener("click", close);
lb.querySelector(".lb-p").addEventListener("click", () => show(cur - 1));
lb.querySelector(".lb-n").addEventListener("click", () => show(cur + 1));
const zoom = () => { lb.classList.toggle("zoom"); lb.querySelector(".lb-z").textContent = lb.classList.contains("zoom") ? "ZOOM −" : "ZOOM +"; };
lb.querySelector(".lb-z").addEventListener("click", zoom);
img.addEventListener("click", zoom);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-stage")) close(); });
addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") close();
  else if (e.key === "ArrowRight") show(cur + 1);
  else if (e.key === "ArrowLeft") show(cur - 1);
  else if (e.key === "Tab") {
    const f = [...lb.querySelectorAll("button")], i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }
});

}
