// Gerçek 3D yüz: ışık, kamera, döndürme, yakınlaştırma ve bölge seçimi. Model ve three.js yalnızca bu sayfada yüklenir.
import { WebGLRenderer, Scene, PerspectiveCamera, MeshPhysicalMaterial, TextureLoader, DirectionalLight, HemisphereLight, Vector2, Vector3, Raycaster, Color, MathUtils, ACESFilmicToneMapping } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { regions, regionIds, MIDLINE } from '../regions.js';

const CENTER = new Vector3(0, 0.75, 0), FAR = [5.5, 15];
const near = (p, r) => Math.hypot((Math.abs(p.x - MIDLINE) - r.at[0]) / r.size[0], (p.y - r.at[1]) / r.size[1], (p.z - r.at[2]) / r.size[2]);
// Dokunulan noktaya en yakın bölge; kulak, ense ve boyun boş döner.
export const regionAt = (p) => { const [d, id] = regionIds.map((id) => [near(p, regions[id]), id]).sort((a, b) => a[0] - b[0])[0]; return d < 1.15 ? id : null; };

export async function createFace(canvas, { onPick, onHover, onFrame, onLost, still }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  const scene = new Scene(), camera = new PerspectiveCamera(32, 1, 0.1, 60);
  const [gltf, normalMap] = await Promise.all([new GLTFLoader().loadAsync('/3d/yuz.glb'), new TextureLoader().loadAsync('/3d/yuz-normal.webp')]);
  const mesh = gltf.scene.getObjectByName('LeePerrySmith');
  const glow = { uA: { value: new Vector3() }, uB: { value: new Vector3(1, 1, 1) }, uC: { value: new Vector3() }, uD: { value: new Vector3(1, 1, 1) }, uOn: { value: 0 }, uHover: { value: 0 }, uTint: { value: new Color('#7a4fd0') } };
  const skin = new MeshPhysicalMaterial({ color: '#e2d6f0', roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.45, sheen: 0.6, sheenColor: new Color('#b9a3d9'), sheenRoughness: 0.5, normalMap, normalScale: new Vector2(0.75, 0.75) });
  skin.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, glow);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform vec3 uA, uB, uC, uD, uTint; uniform float uOn, uHover;\nfloat spot(vec3 c, vec3 r) { return smoothstep(1.1, 0.45, length((vec3(abs(vAt.x - (${MIDLINE})), vAt.yz) - c) / r)); }`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat on = max(spot(uA, uB) * uOn, spot(uC, uD) * uHover * 0.55);\ndiffuseColor.rgb = mix(diffuseColor.rgb, uTint, on * 0.72);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uTint * on * 0.28;');
  };
  mesh.material = skin;
  scene.add(mesh, new HemisphereLight('#f1ecf8', '#2a1f3d', 0.55));
  for (const [color, power, ...at] of [['#ffffff', 2.1, -4, 5, 7], ['#b9a3d9', 3.4, 7, 2, -3], ['#8a63e0', 2.6, -7, 0, -4]]) { const l = new DirectionalLight(color, power); l.position.set(...at); scene.add(l); }

  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: !still, dampingFactor: 0.07, enablePan: false, enableZoom: true, minDistance: FAR[0], maxDistance: FAR[1], minPolarAngle: 1.05, maxPolarAngle: 1.95, autoRotate: !still, autoRotateSpeed: 0.9, rotateSpeed: 0.85 });
  controls.target.copy(CENTER);
  canvas.style.touchAction = 'pan-y'; // telefonda dikey kaydırma sayfada kalır
  // Fare tekerleği sayfayı kaydırır; ctrl/cmd + tekerlek ve iki parmak yakınlaştırır.
  canvas.addEventListener('wheel', (e) => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); }, { capture: true });

  const place = (az, el, dist) => { const a = MathUtils.degToRad(az), p = MathUtils.degToRad(90 + el); return new Vector3().setFromSphericalCoords(dist, p, a); }; // hedefe göre
  const home = () => (canvas.clientWidth < 600 ? 13.2 : 11.6);
  camera.position.copy(place(-24, 0, home())).add(CENTER);

  const aim = CENTER.clone(); // bakılan nokta: seçilen bölgeye kayar
  let box = [1, 1], goal = null, picked = null, over = null, raf = 0, seen = true, idle = 0;
  const polar = (o) => { return { r: o.length(), a: Math.atan2(o.x, o.z), p: Math.acos(o.y / o.length()) }; };
  const here = () => polar(camera.position.clone().sub(controls.target));
  const go = (az, el, dist) => { controls.autoRotate = false; const to = place(az, el, dist); if (still) { controls.target.copy(aim); camera.position.copy(to).add(aim); controls.update(); wake(); } else { goal = polar(to); wake(); } };
  const size = () => { const { clientWidth: w, clientHeight: h } = canvas; if (!w) return; box = [w, h]; renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.75 : 2)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); wake(); };
  const ease = (a, b, k = 0.12) => (still ? b : a + (b - a) * k);
  const frame = () => {
    raf = 0;
    if (!seen) return;
    if (goal) {
      const c = here(); controls.target.lerp(aim, 0.075); let da = goal.a - c.a; da = Math.atan2(Math.sin(da), Math.cos(da));
      const a = c.a + da * 0.075, p = c.p + (goal.p - c.p) * 0.075, r = c.r + (goal.r - c.r) * 0.075;
      camera.position.setFromSphericalCoords(r, p, a).add(controls.target);
      if (Math.abs(da) + Math.abs(goal.r - c.r) + controls.target.distanceTo(aim) < 0.012) goal = null;
    }
    const moved = controls.update();
    glow.uOn.value = ease(glow.uOn.value, picked ? 1 : 0); glow.uHover.value = ease(glow.uHover.value, over && over !== picked ? 1 : 0);
    renderer.render(scene, camera); onFrame?.(spots(), box);
    idle = moved || goal || controls.autoRotate ? 0 : idle + 1;
    if (idle < 40) raf ||= requestAnimationFrame(frame); // tek döngü (controls.update içindeki wake de kare ister); durunca çizim de durur
  };
  function wake() { idle = 0; raf ||= requestAnimationFrame(frame); }

  // Etiketlerin ekrandaki yeri; yüzün arkasında kalan gizlenir.
  const v = new Vector3(), n = new Vector3();
  const spots = () => regionIds.map((id) => { const { at } = regions[id], side = Math.sign(camera.position.x) || 1; v.set(at[0] * side + MIDLINE, at[1], at[2]); n.copy(v).sub(new Vector3(0, at[1], -0.4)).normalize(); const shown = n.dot(camera.position.clone().sub(v).normalize()) > 0.12; v.project(camera); return { id, shown, x: (v.x + 1) / 2, y: (1 - v.y) / 2 }; });

  const ray = new Raycaster(), m = new Vector2();
  const hit = (e) => { const r = canvas.getBoundingClientRect(); m.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); ray.setFromCamera(m, camera); const h = ray.intersectObject(mesh)[0]; return h ? regionAt(mesh.worldToLocal(h.point.clone())) : null; };
  let down = null;
  const stopTurn = () => { controls.autoRotate = false; goal = null; };
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; stopTurn(); wake(); });
  canvas.addEventListener('pointerup', (e) => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7) { const id = hit(e); if (id) onPick(id); } down = null; });
  canvas.addEventListener('pointermove', (e) => { if (down || e.pointerType === 'touch') return; const id = hit(e); if (id !== over) { over = id; if (id) { glow.uC.value.set(...regions[id].at); glow.uD.value.set(...regions[id].size); } canvas.style.cursor = id ? 'pointer' : 'grab'; onHover?.(id); wake(); } });
  canvas.addEventListener('pointerleave', () => { over = null; onHover?.(null); wake(); });
  controls.addEventListener('change', wake);
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(canvas);
  size();
  // Ekran kartı bağlantısı koparsa sayfa resme döner, geri gelirse 3D sürer. Sayfadan çıkınca bellek bırakılır.
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onLost?.(true); });
  canvas.addEventListener('webglcontextrestored', () => { onLost?.(false); wake(); });
  addEventListener('pagehide', (e) => { if (!e.persisted) { seen = false; cancelAnimationFrame(raf); renderer.dispose(); } });

  return {
    select(id) { picked = id; if (id) { const { at, size: s, look } = regions[id]; aim.set(at[0] * 0.75 + MIDLINE, at[1], CENTER.z).lerp(CENTER, 0.25); glow.uA.value.set(...at); glow.uB.value.set(...s); go(look[0], look[1], look[2] * 1.24 * (home() / 11.6)); } wake(); },
    mark(id) { picked = id; glow.uA.value.set(...regions[id].at); glow.uB.value.set(...regions[id].size); wake(); }, // kamerayı oynatmadan boyar
    turn(deg) { const c = goal ?? here(); go(MathUtils.radToDeg(c.a) + deg, MathUtils.radToDeg(c.p) - 90, c.r); },
    zoom(k) { const c = goal ?? here(); go(MathUtils.radToDeg(c.a), MathUtils.radToDeg(c.p) - 90, MathUtils.clamp(c.r * k, ...FAR)); },
    reset() { aim.copy(CENTER); go(0, 0, home()); },
    angle: () => MathUtils.radToDeg(here().a), distance: () => here().r,
  };
}
