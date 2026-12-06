// Site interactions. Everything degrades gracefully: content is in the HTML,
// and with reduced motion all effects are skipped.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as unknown as T[];

/* Mobile menu */
const nav = document.querySelector('.nav');
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
menuBtn?.addEventListener('click', () => {
  const open = nav!.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.querySelector('span')!.textContent = open ? '×' : '+';
});

/* Helsinki clock in the dock */
const clock = document.querySelector('[data-clock]');
const tick = () => { if (clock) clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', hour: '2-digit', minute: '2-digit' }).format(new Date()); };
tick(); setInterval(tick, 30000);

/* Scroll progress line */
const bar = document.querySelector<HTMLElement>('.progress i');
const onScroll = () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.height = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* Counters */
function count(el: HTMLElement) {
  const end = Number(el.dataset.count); const pad = Number(el.dataset.pad || 0);
  const fmt = (n: number) => String(Math.round(n)).padStart(pad, '0');
  if (reduce) { el.textContent = fmt(end); return; }
  const t0 = performance.now(); const dur = 1400;
  const step = (t: number) => { const p = Math.min(1, (t - t0) / dur); el.textContent = fmt(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  el.textContent = fmt(0); requestAnimationFrame(step);
}

/* Reveal on scroll */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target as HTMLElement;
    el.classList.add('in');
    $$('[data-count]', el).forEach(count);
    if (el.matches('[data-frame]')) {
      el.classList.add('live');
      setTimeout(() => el.classList.add('done'), 2600);
    }
    io.unobserve(el);
  }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
$$('.rv, .split, [data-frame]').forEach((el) => (reduce ? el.classList.add('in') : io.observe(el)));
if (reduce) $$('[data-count]').forEach(count);

/* Floating collaborator cursors: gentle wander + parallax */
if (!reduce) {
  type C = { el: HTMLElement; ax: number; ay: number; px: number; py: number; s: number; d: number };
  const cs: C[] = $$('.fc').map((el, i) => ({ el, ax: 18 + (i % 4) * 6, ay: 10 + (i % 3) * 6, px: Math.random() * 6.28, py: Math.random() * 6.28, s: 0.25 + (i % 5) * 0.06, d: 0.4 + (i % 4) * 0.25 }));
  let mx = 0, my = 0;
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  const visible = new Set<Element>();
  const vio = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))));
  $$('[data-cursors]').forEach((c) => vio.observe(c));
  const loop = (t: number) => {
    const s = t / 1000;
    for (const c of cs) {
      if (!visible.has(c.el.parentElement!)) continue;
      const x = Math.sin(s * c.s + c.px) * c.ax + mx * 30 * c.d;
      const y = Math.cos(s * c.s * 0.8 + c.py) * c.ay + my * 24 * c.d;
      c.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  /* Hero portrait parallax */
  const portrait = document.querySelector<HTMLElement>('[data-parallax]');
  const big = document.querySelector<HTMLElement>('[data-bigword]');
  if (portrait || big) addEventListener('scroll', () => {
    const y = Math.min(scrollY, innerHeight);
    if (portrait) portrait.style.transform = `translate3d(0,${y * 0.12}px,0)`;
    if (big) big.style.transform = `translate3d(0,${y * 0.28}px,0)`;
  }, { passive: true });
}

/* Custom cursor (desktop only) */
if (fine && !reduce) {
  document.documentElement.classList.add('has-cur');
  const cur = document.querySelector<HTMLElement>('.cur')!;
  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('pointermove', (e) => { if (x < 0) { cx = e.clientX; cy = e.clientY; } x = e.clientX; y = e.clientY; }, { passive: true });
  const f = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(f); };
  requestAnimationFrame(f);
  document.addEventListener('pointerover', (e) => {
    cur.classList.toggle('big', !!(e.target as Element).closest('a, button, [data-hover], input, textarea, select'));
  });
}

/* Generic filter bars: <div data-filter="group"> buttons[data-f] + items[data-cats] */
$$('[data-filter]').forEach((bar) => {
  const group = bar.getAttribute('data-filter');
  const items = $$(`[data-group="${group}"] [data-cats]`);
  const btns = $$<HTMLButtonElement>('button[data-f]', bar);
  const status = document.querySelector(`[data-status="${group}"]`);
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.f!;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let n = 0;
    items.forEach((it) => {
      const show = f === 'all' || (it.getAttribute('data-cats') || '').split('|').includes(f);
      (it as HTMLElement).hidden = !show; if (show) { n++; it.classList.add('in'); }
    });
    if (status) status.textContent = `${n} shown`;
  }));
});

/* Contact form: validates, then opens the visitor's email app. No message is sent by this site. */
const form = document.querySelector<HTMLFormElement>('[data-contact]');
if (form) {
  const out = form.querySelector<HTMLElement>('[data-out]')!;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    $$<HTMLInputElement>('input, textarea, select', form).forEach((f) => {
      const err = form.querySelector(`#${f.id}-err`);
      let msg = '';
      if (f.required && !f.value.trim()) msg = 'Required.';
      else if (f.type === 'email' && f.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) msg = 'Enter a valid email address.';
      else if (f.id === 'c-msg' && f.value.trim().length < 20) msg = 'Please write at least 20 characters.';
      f.setAttribute('aria-invalid', String(!!msg));
      if (err) err.textContent = msg;
      if (msg) ok = false;
    });
    if (!ok) { out.textContent = 'Please fix the highlighted fields.'; (form.querySelector('[aria-invalid="true"]') as HTMLElement)?.focus(); return; }
    const v = (id: string) => (form.querySelector(`#${id}`) as HTMLInputElement).value.trim();
    const subject = `[Portfolio] ${v('c-topic')} — ${v('c-name')}`;
    const body = `${v('c-msg')}\n\n— ${v('c-name')}${v('c-org') ? ', ' + v('c-org') : ''}\n${v('c-email')}`;
    location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    out.textContent = 'Your email app should open with the message ready. Nothing is sent until you press send there. If it did not open, email me directly at the address above.';
  });
}
