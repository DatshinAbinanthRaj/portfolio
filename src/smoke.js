// Story section background: slow volumetric smoke lit by warm amber and ember light.
// Original procedural shader (domain-warped fractal noise). Runs only while visible,
// at reduced resolution and ~30 fps. Reduced motion or no WebGL: the still image stays.

export const SMOKE_FRAG = `
precision highp float;
uniform vec2 r;
uniform float t;
uniform float oct;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 6; i++) { if (float(i) >= oct) break; v += a * n(p); p = m * p; a *= 0.5; }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / r;
  vec2 p = (gl_FragCoord.xy - 0.5 * r) / r.y * 1.7;
  float T = t * 0.03;
  p.y -= T * 0.6;                                   // the whole mass drifts slowly upward
  vec2 q = vec2(fbm(p + vec2(0.0, T)), fbm(p + vec2(5.2, 1.3) - T * 0.7));
  vec2 w = vec2(fbm(p + 2.0 * q + vec2(1.7, 9.2) + T * 1.2), fbm(p + 2.0 * q + vec2(8.3, 2.8) - T * 0.9));
  float f = fbm(p + 1.5 * w);
  float big = fbm(p * 0.45 + w * 0.6 + vec2(3.1, -T * 0.4));   // slow, soft back layer for depth
  f = mix(f, big, 0.35);
  float d = smoothstep(0.28, 0.95, f);              // smoke density
  float edge = smoothstep(0.45, 0.75, f) - smoothstep(0.75, 1.0, f);  // bright rims on the folds
  // warm light sources sitting behind the smoke
  float l1 = exp(-length((uv - vec2(0.22, 0.12)) * vec2(1.1, 1.5)) * 2.4);
  float l2 = exp(-length((uv - vec2(0.84, 0.30)) * vec2(1.3, 1.7)) * 2.9);
  float l3 = exp(-length((uv - vec2(0.55, 0.95)) * vec2(1.0, 2.2)) * 3.4);
  vec3 col = vec3(0.010, 0.009, 0.009);
  col += vec3(0.11, 0.105, 0.10) * d;                         // charcoal body
  col += d * d * vec3(1.00, 0.52, 0.16) * l1 * 1.05;            // amber
  col += d * d * vec3(0.78, 0.13, 0.05) * l2 * 0.85;            // dark red
  col += d * vec3(0.95, 0.38, 0.10) * l3 * 0.28;                // burnt orange from above
  col += edge * (vec3(1.0, 0.55, 0.2) * l1 + vec3(0.8, 0.18, 0.06) * l2) * 0.10;
  col *= smoothstep(1.35, 0.35, length((uv - 0.5) * vec2(1.25, 1.0)));   // vignette
  col += (h(gl_FragCoord.xy + fract(t * 7.0)) - 0.5) * 0.010;            // fine grain against banding
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

const VERT = "attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }";

export function initSmoke(canvas, { reduced } = {}) {
  if (!canvas || reduced) return;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, SMOKE_FRAG);
  if (!vs || !fs) return;
  const pr = gl.createProgram();
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "a");
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(pr, "r"), uT = gl.getUniformLocation(pr, "t"), uO = gl.getUniformLocation(pr, "oct");

  const small = matchMedia("(max-width: 809.98px)").matches;
  const scale = small ? 0.38 : 0.5;
  gl.uniform1f(uO, small ? 5 : 6);
  const size = () => {
    const w = Math.min(1100, Math.round(canvas.clientWidth * scale)), h = Math.round(canvas.clientHeight * scale * (w / Math.max(1, canvas.clientWidth * scale)));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); gl.uniform2f(uR, w, h); }
  };
  const t0 = performance.now() - 60000;           // start mid-drift so the first frame matches the still
  let raf = 0, last = 0, on = false;
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    if (now - last < 32) return;
    last = now;
    size();
    gl.uniform1f(uT, ((now - t0) / 1000) % 20000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!on) { on = true; canvas.classList.add("on"); }
  };
  let seen = false;
  const sync = () => {
    const run = seen && !document.hidden;
    if (run && !raf) raf = requestAnimationFrame(frame);
    else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: "100px" }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
}
