// Hero object: a glossy black liquid stream dripping onto a geodesic node lattice.
// Original three.js scene, rendered with a procedural studio environment.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function initHero(canvas, { mobile, reduced }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    canvas.remove();
    return null;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
  // Software renderers (no GPU) get a single still frame instead of an animation loop.
  let soft = false;
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "";
    soft = /swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch (e) {}
  const still = reduced || soft;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const glossy = new THREE.MeshPhysicalMaterial({
    color: 0x030303, roughness: 0.06, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.04,
    envMapIntensity: 1.35, specularIntensity: 1, ior: 1.5,
  });

  const root = new THREE.Group();
  scene.add(root);

  // ---- liquid stream (lathe profile, wobbled in the vertex shader)
  const pts = [];
  const N = 90;
  for (let i = 0; i <= N; i++) {
    const t = i / N; // 0 bottom tip -> 1 top
    const y = -1.15 + t * 6.2;
    let r;
    if (t < 0.02) r = Math.sin((t / 0.02) * Math.PI * 0.5) * 0.55;
    else if (t < 0.17) { const u = (t - 0.02) / 0.15; r = 0.55 + 0.42 * Math.sin(u * Math.PI * 0.62); }
    else if (t < 0.36) { const u = (t - 0.17) / 0.19; r = 0.97 - 0.72 * (1 - Math.cos(u * Math.PI)) * 0.5; }
    else { const u = (t - 0.36) / 0.64; r = 0.25 - 0.06 * u + 0.025 * Math.sin(u * 9); }
    pts.push(new THREE.Vector2(Math.max(r, 0.001), y));
  }
  const streamGeo = new THREE.LatheGeometry(pts, mobile ? 48 : 80);
  const uniforms = { uTime: { value: 0 } };
  const streamMat = glossy.clone();
  streamMat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = uniforms.uTime;
    sh.vertexShader = "uniform float uTime;\n" + sh.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
       float h = clamp((position.y + 1.15) / 6.2, 0.0, 1.0);
       float bulb = 1.0 - smoothstep(0.0, 0.38, h);
       float sw = sin(uTime * 0.9 + position.y * 0.9) * 0.08 * (1.0 - h);
       transformed.x += sw;
       float pulse = 1.0 + 0.05 * sin(uTime * 1.6) * bulb;
       transformed.xz *= pulse;
       transformed.y -= 0.12 * (0.5 + 0.5 * sin(uTime * 0.8)) * bulb;
       transformed.x += sin(position.y * 3.0 + uTime * 2.0) * 0.012;`
    );
  };
  const stream = new THREE.Mesh(streamGeo, streamMat);
  stream.position.set(-0.25, 0.6, 0);
  stream.rotation.z = 0.06;

  // ---- geodesic node lattice
  const lattice = new THREE.Group();
  const ico = new THREE.IcosahedronGeometry(1.25, mobile ? 1 : 2);
  const pos = ico.attributes.position;
  const verts = [];
  const key = (v) => v.toArray().map((n) => n.toFixed(3)).join(",");
  const vmap = new Map();
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    const k = key(v);
    if (!vmap.has(k)) { vmap.set(k, verts.length); verts.push(v); }
  }
  const edges = new Set();
  for (let i = 0; i < pos.count; i += 3) {
    const ids = [0, 1, 2].map((j) => vmap.get(key(new THREE.Vector3().fromBufferAttribute(pos, i + j))));
    for (const [a, b] of [[ids[0], ids[1]], [ids[1], ids[2]], [ids[2], ids[0]]]) edges.add(a < b ? `${a}-${b}` : `${b}-${a}`);
  }
  const strutGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 8, 1, true);
  const struts = new THREE.InstancedMesh(strutGeo, glossy, edges.size);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), s = new THREE.Vector3();
  let ei = 0;
  for (const e of edges) {
    const [a, b] = e.split("-").map(Number);
    const A = verts[a], B = verts[b];
    const mid = A.clone().add(B).multiplyScalar(0.5);
    const dir = B.clone().sub(A);
    const len = dir.length();
    q.setFromUnitVectors(up, dir.normalize());
    s.set(1, len, 1);
    m.compose(mid, q, s);
    struts.setMatrixAt(ei++, m);
  }
  const nodeGeo = new THREE.SphereGeometry(mobile ? 0.09 : 0.075, 12, 8);
  const nodes = new THREE.InstancedMesh(nodeGeo, glossy, verts.length);
  verts.forEach((v, i) => { m.compose(v, q.identity(), s.set(1, 1, 1)); nodes.setMatrixAt(i, m); });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.08, 2), new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.35, metalness: 0, envMapIntensity: 0.25 }));
  lattice.add(struts, nodes, core);
  lattice.scale.set(1.04, 0.86, 0.95);

  // ---- small floating nodes
  const floaters = [];
  for (let i = 0; i < 3; i++) {
    const f = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), glossy);
    f.userData = { r: 1.8 + i * 0.35, sp: 0.25 + i * 0.07, ph: i * 2.1, yb: -0.4 + i * 1.1 };
    floaters.push(f);
    root.add(f);
  }

  if (mobile) {
    lattice.position.set(0, 0, 0);
    lattice.scale.multiplyScalar(1.3);
    camera.position.z = 9;
    root.add(lattice);
  } else {
    lattice.position.set(0.3, -1.0, -0.6);
    root.add(stream, lattice);
  }

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let visible = true, raf = 0, t0 = performance.now(), mx = 0, my = 0, last = 0;
  const minDt = mobile ? 1000 / 30 : 0;
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible && !raf && !still) loop(); });
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf && !still) loop(); });
  io.observe(canvas);
  addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  function frame(t) {
    uniforms.uTime.value = t;
    lattice.rotation.y = t * 0.18;
    lattice.rotation.x = -0.25 + Math.sin(t * 0.3) * 0.06;
    floaters.forEach((f, i) => {
      const d = f.userData;
      f.position.set(Math.cos(t * d.sp + d.ph) * d.r, d.yb + Math.sin(t * 0.7 + d.ph) * 0.25, Math.sin(t * d.sp + d.ph) * 0.8);
      f.rotation.set(t * 0.8, t * 1.1 + i, 0);
    });
    root.rotation.y += (mx * 0.25 - root.rotation.y) * 0.04;
    root.rotation.x += (my * 0.12 - root.rotation.x) * 0.04;
    renderer.render(scene, camera);
  }
  function loop(now = performance.now()) {
    raf = 0;
    if (!visible || document.hidden) return;
    if (now - last >= minDt) { last = now; frame((now - t0) / 1000); }
    if (!still) raf = requestAnimationFrame(loop);
  }
  loop();
  return { root };
}
