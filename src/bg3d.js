// Section backgrounds rendered with three.js (loaded only on devices with a hardware GPU).
import * as THREE from "three";
import { makeRenderer, glossyKit, loopWhenVisible } from "./hero3d.js";

// ---------- wireframe terrain behind the expertise list
export function initTerrain(canvas, { still }) {
  const renderer = makeRenderer(canvas, 1.5);
  renderer.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 3.2, 9);
  camera.lookAt(0, 0.2, 0);
  const geo = new THREE.PlaneGeometry(26, 14, 150, 80);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, wireframe: true, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      uniform float uTime; varying float vA;
      vec3 h(vec3 p){ p = vec3(dot(p,vec3(127.1,311.7,74.7)), dot(p,vec3(269.5,183.3,246.1)), dot(p,vec3(113.5,271.9,124.6))); return fract(sin(p)*43758.5453)*2.0-1.0; }
      float n(vec3 p){ vec3 i=floor(p), f=fract(p), u=f*f*(3.0-2.0*f);
        return mix(mix(mix(dot(h(i),f),dot(h(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
                   mix(mix(dot(h(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z); }
      void main(){
        vec3 p = position;
        float e = n(vec3(p.x*0.28, p.z*0.28, uTime*0.05))*1.6 + n(vec3(p.x*0.7, p.z*0.7, uTime*0.08))*0.45;
        float rise = smoothstep(-9.0, 9.0, p.x);
        p.y += max(e, -0.2) * (0.6 + rise * 1.3);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float depth = -mv.z;
        vA = (1.0 - smoothstep(6.0, 15.0, depth)) * smoothstep(1.0, 4.0, depth) * (0.25 + rise * 0.75);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(vec3(1.0), vA * 0.16); }`,
  });
  scene.add(new THREE.Mesh(geo, mat));
  const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  resize(); new ResizeObserver(resize).observe(canvas);
  loopWhenVisible(canvas, (t) => { mat.uniforms.uTime.value = t; renderer.render(scene, camera); }, { still, fps: 30 });
}

// ---------- glossy hexagon wall with slow drips (how I work)
export function initHow(canvas, { still, mobile }) {
  const renderer = makeRenderer(canvas, 1);
  renderer.toneMappingExposure = 0.55;
  const scene = new THREE.Scene();
  const { env } = glossyKit(renderer);
  // very dark glass: only edges catch light, like the reference
  const glossy = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.3, metalness: 0.0, envMapIntensity: 0.18, envMap: env });
  const dripMat = new THREE.MeshPhysicalMaterial({ color: 0x010101, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.6, envMap: env });
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  // hexagon wall
  const R = 1.25, COLS = 18, ROWS = 15;
  const hex = new THREE.CylinderGeometry(R * 0.985, R * 0.93, 0.9, 6, 1);
  hex.rotateX(Math.PI / 2);
  hex.rotateZ(Math.PI / 6);
  const wall = new THREE.InstancedMesh(hex, glossy, COLS * ROWS);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1);
  let i = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = (c - COLS / 2) * R * 1.75 + (r % 2) * R * 0.875;
    const y = (r - ROWS / 2) * R * 1.52;
    const z = -6 - Math.sin(c * 1.7 + r * 2.3) * 0.35;
    q.setFromEuler(new THREE.Euler(Math.sin(r * 3.1 + c) * 0.06, Math.cos(c * 2.7 + r) * 0.06, 0));
    m.compose(new THREE.Vector3(x, y, z), q, s);
    wall.setMatrixAt(i++, m);
  }
  scene.add(wall);
  // soft highlight on the hexagon rims
  const ring = new THREE.EdgesGeometry(new THREE.CylinderGeometry(R * 0.985, R * 0.985, 0.01, 6, 1).rotateX(Math.PI / 2).rotateZ(Math.PI / 6));
  const rimMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.11 });
  const rims = new THREE.Group();
  wall.updateMatrixWorld();
  for (let k = 0; k < wall.count; k++) {
    wall.getMatrixAt(k, m);
    const l = new THREE.LineSegments(ring, rimMat);
    l.applyMatrix4(m); l.position.z += 0.46; rims.add(l);
  }
  scene.add(rims);

  // drips: capsules hanging from the top edge, slowly lengthening
  const N = mobile ? 5 : 9;
  const cap = new THREE.CapsuleGeometry(0.28, 1, 8, 20);
  cap.translate(0, -0.5, 0); // hang from the top
  const drips = new THREE.InstancedMesh(cap, dripMat, N);
  const info = Array.from({ length: N }, (_, k) => ({ x: (k / (N - 1) - 0.5) * 22 + Math.sin(k * 7.3) * 0.6, w: 0.6 + ((k * 37) % 5) * 0.22, len: 4 + ((k * 53) % 7) * 1.3, sp: 0.08 + ((k * 17) % 5) * 0.03, ph: (k * 0.37) % 1, z: -2 - ((k * 13) % 4) }));
  scene.add(drips);

  const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  resize(); new ResizeObserver(resize).observe(canvas);
  const top = () => Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;

  loopWhenVisible(canvas, (t) => {
    const yTop = top() + 0.6;
    info.forEach((d, k) => {
      const grow = 0.55 + 0.45 * Math.sin(t * d.sp + d.ph * 6.28);
      const L = d.len * grow;
      m.compose(new THREE.Vector3(d.x, yTop, d.z), q.identity(), s.set(d.w, L, d.w));
      drips.setMatrixAt(k, m);
    });
    s.set(1, 1, 1);
    drips.instanceMatrix.needsUpdate = true;
    wall.rotation.y = rims.rotation.y = Math.sin(t * 0.08) * 0.04;
    renderer.render(scene, camera);
  }, { still, fps: 30 });
}
