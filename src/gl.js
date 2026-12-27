// Shared three.js helpers for the background scenes (renderer, glossy environment, visibility-gated loop).
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function glossyKit(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  const glossy = new THREE.MeshPhysicalMaterial({ color: 0x020202, roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.5, ior: 1.5, envMap: env });
  return { env, glossy };
}

export function makeRenderer(canvas, dpr) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, dpr));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  return renderer;
}

export function loopWhenVisible(canvas, frame, { still = false, fps = 0 } = {}) {
  let visible = true, raf = 0, last = 0;
  const t0 = performance.now();
  const minDt = fps ? 1000 / fps : 0;
  function loop(now = performance.now()) {
    raf = 0;
    if (!visible || document.hidden) return;
    if (now - last >= minDt) { last = now; frame((now - t0) / 1000); }
    if (!still) raf = requestAnimationFrame(loop);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }, { rootMargin: "100px" }).observe(canvas);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible && !raf && !still) loop(); });
  loop();
}

