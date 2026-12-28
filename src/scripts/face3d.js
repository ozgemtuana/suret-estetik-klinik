// Gerçek 3D yüzler (kadın ve erkek; yan yana ya da tek): ışık, kamera, döndürme, yakınlaştırma ve bölge seçimi. Model ve three.js yalnızca bu sayfada yüklenir.
import { WebGLRenderer, Scene, PerspectiveCamera, MeshPhysicalMaterial, TextureLoader, Mesh, Group, BufferAttribute, DirectionalLight, HemisphereLight, Vector2, Vector3, Raycaster, Color, MathUtils, ACESFilmicToneMapping } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { regions, regionIds, people, shapes, lines } from '../regions.js';

const CENTER = new Vector3(0, 0.75, 0), FAR = [5.5, 19];
const near = (p, r, mid) => Math.hypot((Math.abs(p.x - mid) - r.at[0]) / r.size[0], (p.y - r.at[1]) / r.size[1], (p.z - r.at[2]) / r.size[2]);
// Dokunulan noktaya en yakın bölge; kulak, ense ve boyun boş döner.
const regionAt = (p, who) => { const [d, id] = regionIds.map((id) => [near(p, regions[id], people[who].mid), id]).sort((a, b) => a[0] - b[0])[0]; return d < 1.15 ? id : null; };

// Saç telleri: ense ortasından çevreye taranmış ince oluklar; uzaktan bakınca söner ki titremesin.
const HAIR = `varying float vHair; varying vec3 vComb;
vec3 comb(vec3 n, float k) {
  vec3 q = vAt - vec3(-0.07, 1.7, -2.0); float r = max(length(q.xy), 0.05), a = atan(q.y, q.x) + 0.9 * exp(-r * 1.2), g = 0.0, w = length(fwidth(q.xy)) / r;
  for (int i = 0; i < 3; i++) { float f = i == 0 ? 38.0 : i == 1 ? 83.0 : 151.0, m = i == 0 ? 0.5 : i == 1 ? 0.32 : 0.18; g += m * cos(a * f + float(i) * 1.7) * (1.0 - smoothstep(0.6, 2.2, f * w)); }
  vec3 d = normalize(vComb); return normalize(n - 0.2 * k * g * (d - n * dot(d, n)));
}`;

// Alın çizgileri: beş ince, hafif dalgalı oluk.
const LINES = (mid) => `
vec3 crease(vec3 n, float k) {
  vec3 e = (vAt - vec3(${mid.toFixed(2)}, 2.55, 2.1)) / vec3(0.95, 0.5, 0.8); float x = vAt.x - (${mid.toFixed(2)}), g = 0.0, m = k * exp(-2.0 * dot(e, e));
  for (int i = 0; i < 4; i++) { float f = float(i), y = (vAt.y - 2.24 - f * 0.2 - 0.035 * sin(x * (2.6 + f * 0.5) + f * 1.9)) / 0.032; g += y * exp(-y * y) * (1.0 - 0.18 * f); }
  vec3 u = normalize(vUp); return normalize(n - 0.8 * m * g * (u - n * dot(u, n)));
}`;
// Kabartılar köşe noktalarını iter, yüzeyin ışığını da ona göre çevirir.
const SHAPE = (mid) => `
uniform vec3 bumpAt[${shapes.length}], bumpSize[${shapes.length}], bumpDir[${shapes.length}]; uniform float bumpBy[${shapes.length}];
vec3 reshape(vec3 p, inout vec3 n) {
  float s = p.x < ${mid.toFixed(2)} ? -1.0 : 1.0; vec3 q = vec3((p.x - (${mid.toFixed(2)})) * s, p.yz), m = vec3(n.x * s, n.yz), move = vec3(0.0), tilt = vec3(0.0);
  for (int i = 0; i < ${shapes.length}; i++) {
    vec3 e = (q - bumpAt[i]) / bumpSize[i]; float g = exp(-dot(e, e)) * bumpBy[i]; vec3 d = dot(bumpDir[i], bumpDir[i]) < 0.01 ? m : bumpDir[i];
    move += d * g; tilt += -2.0 * g * e / bumpSize[i] * dot(d, m);
  }
  m = normalize(m - tilt + m * dot(tilt, m)); n = vec3(m.x * s, m.yz); return vec3(move.x * s, move.yz);
}`;

async function load(who) {
  const { file, mid, bumps } = people[who];
  const [gltf, normalMap] = await Promise.all([new GLTFLoader().loadAsync(file), bumps && new TextureLoader().loadAsync(bumps)]);
  // Dosyada sıkıştırılmış konumlar gerçek ölçüsüne açılır; bölge ölçüleri bu birimdedir.
  const from = gltf.scene.children[0]; from.updateMatrix();
  const geo = from.geometry, p = geo.attributes.position, v = new Vector3(), out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) v.fromBufferAttribute(p, i).applyMatrix4(from.matrix).toArray(out, i * 3);
  geo.setAttribute('position', new BufferAttribute(out, 3)); geo.computeBoundingSphere();
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const glow = { uA: { value: new Vector3() }, uB: { value: new Vector3(1, 1, 1) }, uC: { value: new Vector3() }, uD: { value: new Vector3(1, 1, 1) }, uOn: { value: 0 }, uHover: { value: 0 }, uTint: { value: new Color('#7a4fd0') }, uHairTint: { value: new Color('#8f74bd') }, bumpAt: { value: shapes.map((s) => new Vector3(...s[who])) }, bumpSize: { value: shapes.map((s) => new Vector3(...s.size)) }, bumpDir: { value: shapes.map((s) => new Vector3(...s.dir)) }, bumpBy: { value: shapes.map((s) => s.by[0]) }, uLines: { value: lines[0] } };
  const skin = new MeshPhysicalMaterial({ color: '#e2d6f0', transparent: true, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.45, sheen: 0.6, sheenColor: new Color('#b9a3d9'), sheenRoughness: 0.5, ...(bumps && { normalMap, normalScale: new Vector2(0.75, 0.75) }) });
  skin.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, glow);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float _hair; varying float vHair; varying vec3 vAt, vComb, vUp;\n' + SHAPE(mid)).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 moved = reshape(position, objectNormal);').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += moved; vUp = normalMatrix * vec3(0.0, 1.0, 0.0);\nvAt = position; vHair = _hair; vComb = normalMatrix * vec3(1.7 - position.y, position.x + 0.07, 0.0);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt, vUp; uniform float uLines; uniform vec3 uA, uB, uC, uD, uTint, uHairTint; uniform float uOn, uHover;\n${HAIR}${LINES(mid)}\nfloat spot(vec3 c, vec3 r) { return smoothstep(1.1, 0.45, length((vec3(abs(vAt.x - (${mid.toFixed(2)})), vAt.yz) - c) / r)); }`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat hair = smoothstep(0.0, 0.05, vHair), on = max(spot(uA, uB) * uOn, spot(uC, uD) * uHover * 0.55) * (1.0 - hair);\ndiffuseColor.rgb = mix(mix(diffuseColor.rgb, uHairTint, hair), uTint, on * 0.72);\n// Omuzların kesik kenarı görünmesin diye büst aşağıya ve yanlara doğru silinir.\ndiffuseColor.a = smoothstep(-3.1, -1.7, vAt.y) * smoothstep(3.5, 2.3, abs(vAt.x));')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (hair > 0.0) normal = comb(normal, hair); normal = crease(normal, uLines * (1.0 - hair));')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uTint * on * 0.28;');
  };
  // Bölge noktası o yüzün kendi yüzeyine oturur (kadının çenesi daha ince).
  const snap = (x, y, z) => { let best = Infinity, at = 0; for (let i = 0; i < out.length; i += 3) { const d = (out[i] - x) ** 2 + (out[i + 1] - y) ** 2 + (out[i + 2] - z) ** 2; if (d < best) { best = d; at = i; } } return new Vector3().fromArray(out, at); };
  const pins = Object.fromEntries(regionIds.map((id) => { const [x, y, z] = regions[id].at; return [id, { 1: snap(mid + x, y, z), [-1]: snap(mid - x, y, z) }]; }));
  const body = new Group(), mesh = new Mesh(geo, skin); body.add(mesh);
  return { who, body, mesh, glow, pins, x: 0 };
}

export async function createFace(canvas, { onPick, onHover, onFrame, onLost, still, who: first = 'both' }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  const scene = new Scene(), camera = new PerspectiveCamera(32, 1, 0.1, 60);
  renderer.autoClear = false;
  const whos = Object.keys(people), models = Object.fromEntries(await Promise.all(whos.map(async (who) => [who, await load(who)])));
  scene.add(...whos.map((w) => models[w].body), new HemisphereLight('#f1ecf8', '#2a1f3d', 0.55));
  for (const [color, power, ...at] of [['#ffffff', 2.1, -4, 5, 7], ['#b9a3d9', 3.4, 7, 2, -3], ['#8a63e0', 2.6, -7, 0, -4]]) { const l = new DirectionalLight(color, power); l.position.set(...at); scene.add(l); }

  // Ekran kartı hazırlığı arka planda biter, sayfa bu sırada donmaz.
  renderer.debug.checkShaderErrors = false; await renderer.compileAsync(scene, camera);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: !still, dampingFactor: 0.07, enablePan: false, enableZoom: true, minDistance: FAR[0], maxDistance: FAR[1], minPolarAngle: 1.05, maxPolarAngle: 1.95, autoRotate: !still, autoRotateSpeed: 0.9, rotateSpeed: 0.85 });
  canvas.style.touchAction = 'pan-y'; // telefonda dikey kaydırma sayfada kalır
  // Fare tekerleği sayfayı kaydırır; ctrl/cmd + tekerlek ve iki parmak yakınlaştırır.
  canvas.addEventListener('wheel', (e) => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); }, { capture: true });

  const place = (az, el, dist) => { const a = MathUtils.degToRad(az), p = MathUtils.degToRad(90 + el); return new Vector3().setFromSphericalCoords(dist, p, a); }; // hedefe göre
  // Yan yana dururken ikisi de sığacak kadar uzaktan bakılır.
  const looks = {}; let asWas = false; // işlem → seçili görünüm; asWas: ilk hali
  const level = (op) => (asWas ? 0 : looks[op] ?? 0);
  const duo = () => shown === 'both', home = () => (duo() ? MathUtils.clamp((8.1 / 0.5735) * (canvas.clientHeight / canvas.clientWidth), 13.8, FAR[1]) : canvas.clientWidth < 600 ? 13.2 : 11.6);
  // Kişinin sahnedeki yeri (genişliğin payı) ve birbirine dönüşü.
  const seat = (w) => { const s = people[w].side; return !duo() ? (shown === w ? [0, 0] : [s * 1.1, 0]) : [(s * 1.95 * box[1]) / (0.5735 * here().r * box[0]), -s * 0.3]; };
  let shown = first, box = [1, 1];
  const middle = () => (duo() ? new Vector3(0, 0.6, 0) : CENTER);
  camera.position.copy(place(duo() ? 0 : -24, 0, home())).add(middle()); controls.target.copy(middle());

  const aim = middle().clone(); // bakılan nokta: seçilen bölgeye kayar
  let all = [], goal = null, picked = null, over = null, overWho = null, raf = 0, seen = true, idle = 0;
  const polar = (o) => { return { r: o.length(), a: Math.atan2(o.x, o.z), p: Math.acos(o.y / o.length()) }; };
  const here = () => polar(camera.position.clone().sub(controls.target));
  const go = (az, el, dist) => { controls.autoRotate = false; const to = place(az, el, dist); if (still) { controls.target.copy(aim); camera.position.copy(to).add(aim); controls.update(); wake(); } else { goal = polar(to); wake(); } };
  const size = () => { const { clientWidth: w, clientHeight: h } = canvas; if (!w) return; box = [w, h]; renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.75 : 2)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); wake(); };
  // Aynı kamera, kişi başına yana kaydırılmış görüntü: ikisi de kendi ekseninde döner.
  const aimAt = (m) => { camera.setViewOffset(box[0], box[1], -m.x * box[0], 0, box[0], box[1]); m.body.updateMatrixWorld(); };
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
    let slide = 0; all = [];
    renderer.clear();
    for (const w of whos) {
      const m = models[w], [x, yaw] = seat(w), { glow } = m;
      slide += Math.abs(x - m.x) + Math.abs(yaw - m.body.rotation.y);
      m.x = ease(m.x, x, 0.09); m.body.rotation.y = ease(m.body.rotation.y, yaw, 0.09);
      glow.uOn.value = ease(glow.uOn.value, !picked ? 0 : regions[picked].ops.some((o) => looks[o]) ? 0.12 : 1); // görünüm denenirken boya çekilir ki fark görünsün
      glow.uHover.value = ease(glow.uHover.value, over && over !== picked && overWho === w ? 1 : 0);
      shapes.forEach((s, i) => { const to = s.by[level(s.op)], now = glow.bumpBy.value[i]; slide += Math.abs(to - now); glow.bumpBy.value[i] = ease(now, to, 0.1); });
      glow.uLines.value = ease(glow.uLines.value, lines[level('botox')], 0.1);
      if (Math.abs(m.x) > 0.95) continue;
      whos.forEach((o) => { models[o].body.visible = o === w; });
      aimAt(m); renderer.clearDepth(); renderer.render(scene, camera); all.push(...spots(m));
    }
    onFrame?.(all, box);
    idle = moved || goal || slide > 0.004 || controls.autoRotate ? 0 : idle + 1;
    if (idle < 40) raf ||= requestAnimationFrame(frame); // tek döngü (controls.update içindeki wake de kare ister); durunca çizim de durur
  };
  function wake() { idle = 0; raf ||= requestAnimationFrame(frame); }

  // Etiketlerin ekrandaki yeri; yüzün arkasında kalan gizlenir.
  const v = new Vector3(), n = new Vector3(), eye = new Vector3();
  const spots = (m) => { m.body.worldToLocal(eye.copy(camera.position)); const side = Math.sign(eye.x) || 1; return regionIds.map((id) => { v.copy(m.pins[id][side]); n.copy(v).sub(new Vector3(0, v.y, -0.4)).normalize(); const front = n.dot(eye.clone().sub(v).normalize()) > 0.12; m.body.localToWorld(v).project(camera); return { who: m.who, id, shown: front, x: (v.x + 1) / 2, y: (1 - v.y) / 2 }; }); };

  const ray = new Raycaster(), m = new Vector2();
  // Önce işarete bakılır (kenarda kalan işarete de dokunulabilsin), sonra yüzeye.
  const hit = (e) => { const r = canvas.getBoundingClientRect(); const dot = all.filter((s) => s.shown).map((s) => [Math.hypot(s.x * r.width + r.left - e.clientX, s.y * r.height + r.top - e.clientY), s]).sort((a, b) => a[0] - b[0])[0]; if (dot?.[0] < 14) return [dot[1].id, dot[1].who];
    m.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); for (const who of [...whos].reverse()) { const p = models[who]; if (Math.abs(p.x) > 0.95) continue; aimAt(p); ray.setFromCamera(m, camera); const h = ray.intersectObject(p.mesh)[0]; if (h) return [regionAt(p.mesh.worldToLocal(h.point.clone()), who), who]; } return [null, null]; };
  let down = null;
  const stopTurn = () => { controls.autoRotate = false; goal = null; };
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; stopTurn(); wake(); });
  canvas.addEventListener('pointerup', (e) => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7) { const [id, who] = hit(e); if (id) onPick(id, who); } down = null; });
  canvas.addEventListener('pointermove', (e) => { if (down || e.pointerType === 'touch') return; const [id, who] = hit(e); if (id !== over || who !== overWho) { over = id; overWho = who; if (id) { const { glow } = models[who]; glow.uC.value.set(...regions[id].at); glow.uD.value.set(...regions[id].size); } canvas.style.cursor = id ? 'pointer' : 'grab'; onHover?.(id, who); wake(); } });
  canvas.addEventListener('pointerleave', () => { over = overWho = null; onHover?.(null); wake(); });
  controls.addEventListener('change', wake);
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(canvas);
  size();
  // Ekran kartı bağlantısı koparsa sayfa resme döner, geri gelirse 3D sürer. Sayfadan çıkınca bellek bırakılır.
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onLost?.(true); });
  canvas.addEventListener('webglcontextrestored', () => { onLost?.(false); wake(); });
  addEventListener('pagehide', (e) => { if (!e.persisted) { seen = false; cancelAnimationFrame(raf); renderer.dispose(); } });

  const paint = (id) => whos.forEach((w) => { models[w].glow.uA.value.set(...regions[id].at); models[w].glow.uB.value.set(...regions[id].size); });
  return {
    look(op, i) { looks[op] = i; wake(); }, // 0: şu anki, 1 ve 2: görünümler
    before(on) { asWas = on; wake(); },
    show(who) { shown = who; wake(); }, // 'both', 'woman' ya da 'man'
    select(id) { picked = id; if (id) { const { at, look } = regions[id]; paint(id); if (duo()) { aim.copy(middle()); go(look[0] * 0.4, look[1], home()); } else { aim.set(at[0] * 0.75, at[1], CENTER.z).lerp(CENTER, 0.25); go(look[0], look[1], look[2] * 1.24 * (home() / 11.6)); } } wake(); },
    mark(id) { picked = id; paint(id); wake(); }, // kamerayı oynatmadan boyar
    turn(deg) { const c = goal ?? here(); go(MathUtils.radToDeg(c.a) + deg, MathUtils.radToDeg(c.p) - 90, c.r); },
    zoom(k) { const c = goal ?? here(); go(MathUtils.radToDeg(c.a), MathUtils.radToDeg(c.p) - 90, MathUtils.clamp(c.r * k, ...FAR)); },
    reset() { aim.copy(middle()); go(0, 0, home()); },
    angle: () => MathUtils.radToDeg(here().a), distance: () => here().r,
  };
}
