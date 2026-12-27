// Mobile / tablet menu: all header links, focus trap, Escape to close.
export function initMenu() {
  const btn = document.querySelector(".menu-btn"), menu = document.getElementById("mmenu");
  if (!btn || !menu) return;
  const links = () => [...menu.querySelectorAll("a")];
  const open = (on) => {
    btn.setAttribute("aria-expanded", on);
    btn.querySelector(".sr").textContent = on ? "Close menu" : "Open menu";
    document.documentElement.classList.toggle("menu-open", on);
    if (on) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add("open")); setTimeout(() => links()[0]?.focus(), 60); }
    else { menu.classList.remove("open"); setTimeout(() => { if (btn.getAttribute("aria-expanded") === "false") menu.hidden = true; }, 400); btn.focus(); }
  };
  btn.addEventListener("click", () => open(btn.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) open(false); });
  addEventListener("keydown", (e) => {
    if (btn.getAttribute("aria-expanded") !== "true") return;
    if (e.key === "Escape") { e.preventDefault(); open(false); }
    if (e.key === "Tab") {
      const f = [...links(), btn], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  matchMedia("(min-width: 1026px)").addEventListener("change", (m) => m.matches && btn.getAttribute("aria-expanded") === "true" && open(false));
}
