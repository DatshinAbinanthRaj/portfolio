// Experience timeline: expand/collapse details, scroll-linked red progress line, reveal on scroll.
export function initExperience({ gsap, ScrollTrigger, reduced }) {
  const sec = document.querySelector(".xp");
  if (!sec) return;
  sec.querySelectorAll(".xp-tog").forEach((b) => {
    const panel = document.getElementById(b.getAttribute("aria-controls"));
    const item = b.closest(".xp-item"), label = b.querySelector(".xp-tog-t");
    if (b.getAttribute("aria-expanded") === "true") item.classList.add("open");
    b.addEventListener("click", () => {
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("open", open);
      item.classList.toggle("open", open);
      open ? panel.removeAttribute("inert") : panel.setAttribute("inert", "");
      label.textContent = open ? "HIDE DETAILS" : "DETAILS";
      setTimeout(() => ScrollTrigger && ScrollTrigger.refresh(), 600);
    });
  });
  const line = sec.querySelector(".xp-line i"), wrap = sec.querySelector(".xp-line-wrap");
  if (reduced || !gsap) { if (line) line.style.setProperty("--p", 1); return; }
  gsap.to(line, { "--p": 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 70%", scrub: true } });
  sec.querySelectorAll(".xp-item, .xp-shift, .xp-phase").forEach((el) => {
    gsap.from(el, { opacity: 0, y: 50, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });
  gsap.from(".xp-h > span", { opacity: 0, y: 40, duration: 1.3, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".xp-h", start: "top 85%" } });
}
