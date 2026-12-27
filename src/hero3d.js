// Hero object: a viscous glossy-black liquid stream (marching-cubes metaballs) dripping onto a
// geodesic node lattice. Original three.js scene with a procedural studio environment.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";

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

function lattice(glossy, detail) {
  const g = new THREE.Group();
  const ico = new THREE.IcosahedronGeometry(1.25, detail);
  const pos = ico.attributes.position;
  const key = (v) => v.toArray().map((n) => n.toFixed(3)).join(",");
  const vmap = new Map(), verts = [];
  for (let i = 0; i < pos.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(pos, i); const k = key(v); if (!vmap.has(k)) { vmap.set(k, verts.length); verts.push(v); } }
  const edges = new Set();
  for (let i = 0; i < pos.count; i += 3) {
    const ids = [0, 1, 2].map((j) => vmap.get(key(new THREE.Vector3().fromBufferAttribute(pos, i + j))));
    for (const [a, b] of [[ids[0], ids[1]], [ids[1], ids[2]], [ids[2], ids[0]]]) edges.add(a < b ? `${a}-${b}` : `${b}-${a}`);
  }
  const struts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 8, 1, true), glossy, edges.size);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), s = new THREE.Vector3();
  let i = 0;
  for (const e of edges) {
    const [a, b] = e.split("-").map(Number);
    const A = verts[a], B = verts[b], mid = A.clone().add(B).multiplyScalar(0.5), dir = B.clone().sub(A), len = dir.length();
    q.setFromUnitVectors(up, dir.normalize()); m.compose(mid, q, s.set(1, len, 1)); struts.setMatrixAt(i++, m);
  }
  const nodes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 12, 8), glossy, verts.length);
  verts.forEach((v, k) => { m.compose(v, q.identity(), s.set(1, 1, 1)); nodes.setMatrixAt(k, m); });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 2), new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.4, envMapIntensity: 0.2, envMap: glossy.envMap }));
  g.add(struts, nodes, core);
  return g;
}

export function initHero(canvas, { mobile, reduced, soft }) {
  let renderer;
  try { renderer = makeRenderer(canvas, mobile ? 1.5 : 2); } catch (e) { return null; }
  const scene = new THREE.Scene();
  const { env, glossy } = glossyKit(renderer);
  scene.environment = env;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11);
  const root = new THREE.Group();
  scene.add(root);

  const lat = lattice(glossy, mobile ? 1 : 2);
  let blob = null;
  if (mobile) {
    lat.scale.setScalar(1.25);
    camera.position.z = 9;
    root.add(lat);
  } else {
    blob = new MarchingCubes(56, glossy, false, false, 60000);
    blob.isolation = 70;
    blob.scale.set(2.6, 4.4, 2.6);
    blob.position.set(-0.2, 0.55, 0);
    lat.position.set(0.95, -0.55, -0.5);
    lat.scale.set(1.0, 0.86, 0.92);
    root.add(blob, lat);
  }

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  let mx = 0, my = 0;
  addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  const drops = Array.from({ length: 5 }, (_, i) => ({ ph: i / 5 }));
  function liquid(t) {
    blob.reset();
    const sway = (y) => Math.sin(t * 0.7 + y * 3.2) * 0.012 * (1 - y);
    for (let k = 0; k <= 22; k++) {
      const y = 1.02 - k * 0.026;
      const thick = 0.07 + Math.pow(k / 22, 2.2) * 0.08;
      blob.addBall(0.5 + sway(y), y, 0.5, thick, 12);
    }
    const swell = 0.5 + 0.5 * Math.sin(t * 0.55);
    blob.addBall(0.5 + sway(0.4), 0.37 - swell * 0.03, 0.5, 0.95 + swell * 0.18, 12);
    blob.addBall(0.47 + sway(0.33), 0.31 - swell * 0.05, 0.52, 0.35 + swell * 0.15, 12);
    blob.addBall(0.53, 0.42, 0.47, 0.25, 12);
    for (const d of drops) {
      const p = (t * 0.12 + d.ph) % 1;
      blob.addBall(0.5 + sway(1 - p), 1.02 - p * 0.6, 0.5, 0.05 + p * 0.06, 12);
    }
    blob.update();
  }

  function frame(t) {
    if (blob) liquid(t);
    lat.rotation.y = t * 0.16;
    lat.rotation.x = -0.25 + Math.sin(t * 0.3) * 0.05;
    root.rotation.y += (mx * 0.2 - root.rotation.y) * 0.04;
    root.rotation.x += (my * 0.1 - root.rotation.x) * 0.04;
    renderer.render(scene, camera);
  }
  loopWhenVisible(canvas, frame, { still: reduced || soft, fps: mobile ? 30 : 0 });
  return { root };
}
