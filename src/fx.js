// 2D canvas backgrounds: wireframe terrain, glossy drips, starfield/warp.
const DPR = () => Math.min(devicePixelRatio || 1, 2);

function fit(c) {
  const d = DPR(), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const ctx = c.getContext("2d");
  ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w, h };
}

function onVisible(el, start, stop) {
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "200px" }).observe(el);
}

// value noise
const P = new Uint8Array(512);
{ const p = [...Array(256).keys()]; let seed = 7; for (let i = 255; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const fade = (t) => t * t * (3 - 2 * t);
function noise(x, y) {
  const xi = Math.floor(x) & 255, yi = Math.floor(y) & 255, xf = x - Math.floor(x), yf = y - Math.floor(y);
  const h = (a, b) => P[P[a] + b] / 255;
  const u = fade(xf), v = fade(yf);
  const a = h(xi, yi) + (h(xi + 1, yi) - h(xi, yi)) * u;
  const b = h(xi, yi + 1) + (h(xi + 1, yi + 1) - h(xi, yi + 1)) * u;
  return a + (b - a) * v;
}

// ---------- wireframe terrain (expertise background)
export function terrain(c, reduced) {
  const COLS = 70, ROWS = 34;
  let raf = 0, t = 0;
  const draw = () => {
    const { ctx, w, h } = fit(c);
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.62, horizon = h * 0.28, fov = Math.max(w, 900) * 0.9;
    const P2 = [];
    for (let r = 0; r < ROWS; r++) {
      const row = [];
      for (let k = 0; k < COLS; k++) {
        const x = (k / (COLS - 1) - 0.5) * 26;
        const z = 3 + r * 0.55;
        const n = (noise(k * 0.12 + t * 0.04, r * 0.16) * 0.8 + noise(k * 0.3, r * 0.34 + t * 0.03) * 0.3 + noise(k * 0.7, r * 0.8) * 0.08) / 1.18;
        const y = -2.2 + Math.pow(n, 1.5) * 3.4 * (0.45 + 0.55 * (k / COLS));
        const s = fov / z;
        row.push([cx + x * s * 0.42, horizon + h * 0.55 - y * s * 0.36 - (z - 3) * 6, Math.max(0, 1 - r / ROWS)]);
      }
      P2.push(row);
    }
    ctx.lineWidth = 0.7;
    for (let r = ROWS - 1; r >= 0; r--) {
      for (let k = 0; k < COLS; k++) {
        const p = P2[r][k];
        const a = Math.pow(p[2], 1.6) * 0.24;
        ctx.strokeStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        if (k < COLS - 1) { ctx.moveTo(p[0], p[1]); ctx.lineTo(P2[r][k + 1][0], P2[r][k + 1][1]); }
        if (r < ROWS - 1) { ctx.moveTo(p[0], p[1]); ctx.lineTo(P2[r + 1][k][0], P2[r + 1][k][1]); }
        if (r < ROWS - 1 && k < COLS - 1 && (k + r) % 3 === 0) { ctx.moveTo(p[0], p[1]); ctx.lineTo(P2[r + 1][k + 1][0], P2[r + 1][k + 1][1]); }
        ctx.stroke();
      }
    }
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(21,21,21,1)"); g.addColorStop(0.18, "rgba(21,21,21,.6)"); g.addColorStop(0.45, "rgba(21,21,21,0)"); g.addColorStop(0.8, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  };
  const loop = () => { t += 0.016; draw(); raf = reduced ? 0 : requestAnimationFrame(loop); };
  onVisible(c, () => { if (!raf) loop(); }, () => { cancelAnimationFrame(raf); raf = 0; });
  new ResizeObserver(draw).observe(c);
}

// ---------- glossy drips (how I work background)
export function drips(c, reduced) {
  const drops = Array.from({ length: 16 }, (_, i) => ({
    x: (i + 0.5) / 16 + (Math.sin(i * 12.9) * 0.02),
    w: 26 + ((i * 37) % 5) * 14,
    len: 0.25 + ((i * 53) % 7) / 7 * 0.6,
    sp: 0.012 + ((i * 17) % 5) * 0.004,
    ph: (i * 0.37) % 1,
  }));
  let raf = 0, t = 0;
  const draw = () => {
    const { ctx, w, h } = fit(c);
    ctx.clearRect(0, 0, w, h);
    for (const d of drops) {
      const x = d.x * w, rw = d.w * (w < 800 ? 0.55 : 1);
      const L = (0.25 + ((Math.sin(t * d.sp * 6 + d.ph * 6.28) + 1) / 2) * 0.75) * d.len * h * 1.25;
      const g = ctx.createLinearGradient(x - rw / 2, 0, x + rw / 2, 0);
      g.addColorStop(0, "rgba(255,255,255,0.0)");
      g.addColorStop(0.08, "rgba(255,255,255,0.14)");
      g.addColorStop(0.18, "rgba(30,30,30,0.9)");
      g.addColorStop(0.62, "rgba(8,8,8,0.95)");
      g.addColorStop(0.8, "rgba(255,255,255,0.10)");
      g.addColorStop(0.9, "rgba(20,20,20,0.9)");
      g.addColorStop(1, "rgba(255,255,255,0.0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x - rw / 2, -10);
      ctx.lineTo(x - rw / 2, L - rw * 0.4);
      ctx.bezierCurveTo(x - rw / 2, L + rw * 0.3, x - rw * 0.62, L + rw * 0.9, x, L + rw * 1.05);
      ctx.bezierCurveTo(x + rw * 0.62, L + rw * 0.9, x + rw / 2, L + rw * 0.3, x + rw / 2, L - rw * 0.4);
      ctx.lineTo(x + rw / 2, -10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.beginPath(); ctx.ellipse(x - rw * 0.2, L + rw * 0.35, rw * 0.06, rw * 0.18, 0.2, 0, Math.PI * 2); ctx.fill();
    }
    const g2 = ctx.createLinearGradient(0, 0, 0, h);
    g2.addColorStop(0, "rgba(0,0,0,0.55)"); g2.addColorStop(0.5, "rgba(0,0,0,0.75)"); g2.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = g2; ctx.fillRect(0, 0, w, h);
  };
  const loop = () => { t += 0.016; draw(); raf = reduced ? 0 : requestAnimationFrame(loop); };
  onVisible(c, () => { if (!raf) loop(); }, () => { cancelAnimationFrame(raf); raf = 0; });
  new ResizeObserver(draw).observe(c);
}

// ---------- starfield / warp (eras background). setWarp(0..1)
export function space(c, reduced) {
  const N = 900;
  const stars = Array.from({ length: N }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random(), r: Math.random() }));
  let warp = 0, raf = 0;
  const draw = () => {
    const { ctx, w, h } = fit(c);
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, sc = Math.max(w, h) * 0.6;
    const speed = 0.0007 + warp * 0.02;
    for (const s of stars) {
      const pz = s.z;
      s.z -= speed;
      if (s.z <= 0.02) { s.z = 1; s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; continue; }
      const x = cx + (s.x / s.z) * sc, y = cy + (s.y / s.z) * sc;
      if (x < -50 || x > w + 50 || y < -50 || y > h + 50) { s.z = 1; continue; }
      const size = (1 - s.z) * 2.2 * (0.5 + s.r);
      const a = Math.min(1, (1 - s.z) * 1.4);
      if (warp > 0.05) {
        const tail = Math.min(1, warp) * 9;
        const px = cx + (s.x / (pz + speed * tail)) * sc, py = cy + (s.y / (pz + speed * tail)) * sc;
        ctx.strokeStyle = `rgba(255,255,255,${a})`;
        ctx.lineWidth = Math.max(0.6, size * 0.7);
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill();
      }
    }
  };
  const loop = () => { draw(); raf = reduced ? 0 : requestAnimationFrame(loop); };
  onVisible(c, () => { if (!raf) loop(); }, () => { cancelAnimationFrame(raf); raf = 0; });
  new ResizeObserver(draw).observe(c);
  return { setWarp: (v) => { warp = v; if (reduced) draw(); } };
}
