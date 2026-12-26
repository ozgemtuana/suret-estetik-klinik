import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Model birimiyle yüz noktaları (yüzün orta ekseni x = CX). view: bölgeyi en iyi gösteren açı.
const CX = -0.07;
export const regions = {
  nose: { at: [0, 1.3, 2.4], r: [0.36, 0.5], view: -0.85, crop: [1.25, 2.1] },
  eyelid: { at: [0.63, 1.84, 1.8], r: [0.42, 0.24], pair: true, view: -0.25, crop: [1.75, 1.9] },
  masseter: { at: [1.0, 0.25, 1.1], r: [0.3, 0.52], pair: true, view: 0, crop: [0.75, 3] },
  gum: { at: [0, 0.42, 2.3], r: [0.46, 0.17], view: 0, crop: [0.45, 1.8] },
  eyebag: { at: [0.62, 1.42, 1.85], r: [0.4, 0.15], pair: true, view: -0.25, crop: [1.5, 1.8] },
  botox: { at: [0, 2.72, 2.1], r: [0.85, 0.42], view: -0.2, crop: [2.55, 2.1] },
  filler: { at: [0, 0.4, 2.3], r: [0.52, 0.3], view: -0.45, crop: [0.45, 1.7] },
  lift: { at: [0.85, 0.75, 1.6], r: [0.42, 0.6], pair: true, view: -0.55, crop: [0.8, 3] },
};

const g = (x, y, z, c, r) => Math.exp(-(((x - c[0]) / r[0]) ** 2 + ((y - c[1]) / r[1]) ** 2 + ((z - c[2]) / r[2]) ** 2));

// a: bölge -> 0..1. 0 iken küçük bir "şikâyet" eklenir ki fark görülebilsin.
function deform(px, py, pz, a) {
  const s = Math.sign(px - CX) || 1;
  const x = Math.abs(px - CX);
  let dx = 0, dy = 0, dz = 0, w;

  dz += 0.17 * (1 - 0.95 * a.nose) * g(x, py, pz, [0, 1.52, 2.25], [0.17, 0.24, 0.5]);
  w = g(x, py, pz, [0, 1.04, 2.45], [0.3, 0.26, 0.4]);
  dy += (0.11 * a.nose - 0.05) * w;
  dz += 0.03 * a.nose * w;
  dx -= x * 0.12 * a.nose * g(x, py, pz, [0.18, 1.05, 2.2], [0.3, 0.3, 0.4]);

  w = g(x, py, pz, [0.68, 1.93, 1.8], [0.36, 0.13, 0.4]);
  dz += 0.1 * (1 - a.eyelid) * w;
  dy += (0.035 * a.eyelid - 0.11 * (1 - a.eyelid)) * w;

  dz += (0.17 * (1 - a.eyebag) - 0.03 * a.eyebag) * g(x, py, pz, [0.6, 1.4, 1.95], [0.3, 0.1, 0.35]);

  dx += (0.13 - 0.24 * a.masseter) * g(x, py, pz, [1.08, 0.2, 0.9], [0.45, 0.55, 0.75]);

  w = g(x, py, pz, [0.62, -0.02, 1.7], [0.34, 0.3, 0.5]);
  dx += (0.09 - 0.12 * a.lift) * w;
  dy -= 0.1 * (1 - a.lift) * w;
  w = g(x, py, pz, [0.88, 1.12, 1.55], [0.34, 0.3, 0.45]);
  dx += 0.05 * a.lift * w;
  dz += 0.08 * a.lift * w;

  w = g(x, py, pz, [0, 0.41, 2.3], [0.42, 0.24, 0.4]);
  dy += (py - 0.42) * 0.8 * a.filler * w;
  dz += 0.2 * a.filler * w;
  return [px + s * dx, py + dy, pz + dz];
}

export async function createBust(canvas) {
  const tex = new THREE.TextureLoader();
  const [gltf, normalMap, map, roughnessMap] = await Promise.all([
    new GLTFLoader().loadAsync('/model/head.glb'),
    ...['normal', 'skin', 'rough'].map((n) => tex.loadAsync(`/model/head-${n}.webp`)),
  ]);
  map.colorSpace = THREE.SRGBColorSpace;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(20, 0.8, 1, 60);
  const home = () => { camera.position.set(0, 1.15, 19.5); camera.lookAt(0, 1.05, 0); };
  home();
  // Stüdyo ışığı: yumuşak ortam, gölge düşüren ana ışık, saç ışığı.
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.82;
  renderer.shadowMap.enabled = true;
  map.anisotropy = normalMap.anisotropy = 8;
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.38;
  const key = new THREE.DirectionalLight(0xfff1e2, 2.9);
  key.position.set(-7, 6, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 25 });
  key.shadow.normalBias = 0.04;
  key.shadow.radius = 5;
  key.shadow.intensity = 0.8;
  const rim = new THREE.DirectionalLight(0xe6f0e8, 1.5);
  rim.position.set(6, 3, -4);
  scene.add(key, rim);

  const geo = gltf.scene.getObjectByProperty('isMesh', true).geometry;
  const lines = { value: 1 }, bag = { value: 1 };
  const mat = new THREE.MeshPhysicalMaterial({ map, roughnessMap, roughness: 1.3, specularIntensity: 0.6, normalMap, normalScale: new THREE.Vector2(0.8, 0.8) });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uLines: lines, uBag: bag });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
    // Işık deride yayılır: gölge sınırı kırmızıya döner.
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(
      'reflectedLight.directDiffuse += irradiance *',
      'vec3 sss = vec3(0.4, 0.14, 0.07); reflectedLight.directDiffuse += saturate((dot(geometryNormal, directLight.direction) + sss) / (1.0 + sss)) * directLight.color *'));
    // Burun delikleri ışık sızdırmasın.
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        vec2 np = vec2(abs(vObj.x + 0.07) - 0.19, vObj.z - 2.28) / vec2(0.12, 0.17);
        diffuseColor.rgb *= 1.0 - 0.85 * exp(-dot(np, np)) * smoothstep(1.16, 1.06, vObj.y) * smoothstep(0.84, 0.95, vObj.y);
        // Göz altı torbasının gölgesi.
        float ex = (abs(vObj.x + 0.07) - 0.6) / 0.34, ey = (vObj.y - 1.3 - 0.07 * ex * ex) / 0.075;
        diffuseColor.rgb *= 1.0 - uBag * vec3(0.17, 0.27, 0.22) * exp(-ex * ex - ey * ey) * smoothstep(0.9, 1.4, vObj.z);`);
    // Alın çizgileri: geometri yerine normal bükülür.
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj; uniform float uLines, uBag;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float fx = vObj.x + 0.07, fd = 0.0, fy = vObj.y + 0.05 * cos(fx * 3.0);
        for (int i = 0; i < 3; i++) { float t = (fy - 2.5 - 0.24 * float(i)) / 0.045; fd += t * exp(-t * t); }
        normal = normalize(normal + vec3(0.0, 1.0, 0.0) * fd * uLines * 0.85 * exp(-fx * fx / 0.55) * smoothstep(0.9, 1.6, vObj.z));`);
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = mesh.receiveShadow = true;
  const pivot = new THREE.Group();
  pivot.add(mesh);
  scene.add(pivot);

  const pos = geo.attributes.position, nor = geo.attributes.normal, index = geo.index.array;
  const base = pos.array.slice();
  // UV dikişinde aynı noktadaki köşeler ortak normal alsın.
  const seen = new Map();
  const shared = Array.from({ length: pos.count }, (_, i) => {
    const k = `${base[i * 3].toFixed(4)},${base[i * 3 + 1].toFixed(4)},${base[i * 3 + 2].toFixed(4)}`;
    if (!seen.has(k)) seen.set(k, i);
    return seen.get(k);
  });

  let current = '';
  const apply = (amounts) => {
    const a = Object.fromEntries(Object.keys(regions).map((id) => [id, amounts[id] || 0]));
    const sig = JSON.stringify(a);
    if (sig === current) return;
    current = sig;
    lines.value = 1 - a.botox;
    bag.value = 1 - a.eyebag;
    const p = pos.array, sum = new Float32Array(p.length);
    for (let i = 0; i < pos.count; i++) {
      const o = i * 3;
      if (base[o + 2] > 0 && base[o + 1] > -1) [p[o], p[o + 1], p[o + 2]] = deform(base[o], base[o + 1], base[o + 2], a);
    }
    for (let t = 0; t < index.length; t += 3) {
      const [A, B, C] = [index[t] * 3, index[t + 1] * 3, index[t + 2] * 3];
      const ux = p[B] - p[A], uy = p[B + 1] - p[A + 1], uz = p[B + 2] - p[A + 2], vx = p[C] - p[A], vy = p[C + 1] - p[A + 1], vz = p[C + 2] - p[A + 2];
      const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      for (let k = 0; k < 3; k++) { const o = shared[index[t + k]] * 3; sum[o] += n[0]; sum[o + 1] += n[1]; sum[o + 2] += n[2]; }
    }
    for (let i = 0; i < pos.count; i++) {
      const o = shared[i] * 3, l = Math.hypot(sum[o], sum[o + 1], sum[o + 2]) || 1;
      nor.setXYZ(i, sum[o] / l, sum[o + 1] / l, sum[o + 2] / l);
    }
    pos.needsUpdate = nor.needsUpdate = true;
  };

  let amounts = {};
  const draw = () => { apply(amounts); renderer.render(scene, camera); };
  const size = (w, h) => { renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const v = new THREE.Vector3();

  return {
    draw,
    resize() { size(canvas.clientWidth, canvas.clientHeight); draw(); },
    set(next) { amounts = next; draw(); },
    get angle() { return pivot.rotation.y; },
    set angle(r) { pivot.rotation.y = Math.max(-1.6, Math.min(1.6, r)); draw(); },
    // Bölgenin tuval üzerindeki yeri (yüzde), işaret çizgileri için.
    anchors(id) {
      const { at, r, pair } = regions[id];
      return (pair ? [-1, 1] : [1]).map((s) => {
        v.set(CX + s * at[0], at[1], at[2]).applyAxisAngle(THREE.Object3D.DEFAULT_UP, pivot.rotation.y);
        const facing = v.z / Math.hypot(at[0], at[2]);
        v.project(camera);
        const k = 100 / (2 * 19.5 * Math.tan(THREE.MathUtils.degToRad(10)));
        const turn = Math.cos(pivot.rotation.y + s * Math.atan2(at[0], at[2]) * 0.6);
        return { x: (v.x + 1) * 50, y: (1 - v.y) * 50, rx: r[0] * Math.max(0.35, turn) * k * 1.25, ry: r[1] * k, hidden: facing < 0.6 };
      });
    },
    // Bölgenin yakın plan küçük görseli.
    thumb(id, amount, px = 180) {
      const { crop: [y, h], at, pair, view } = regions[id];
      const keep = pivot.rotation.y, ratio = renderer.getPixelRatio();
      const w = canvas.clientWidth, ch = canvas.clientHeight;
      pivot.rotation.y = view;
      renderer.setPixelRatio(1);
      size(px, px);
      const wide = pair && h > 2.5;
      const cx = wide ? 0 : pair ? -0.62 : 0;
      v.set(cx, y, at[2]).applyAxisAngle(THREE.Object3D.DEFAULT_UP, view);
      const d = h / 2 / Math.tan(THREE.MathUtils.degToRad(10));
      camera.position.set(v.x, y, v.z + d);
      camera.lookAt(v.x, y, 0);
      apply({ ...amounts, [id]: amount });
      renderer.render(scene, camera);
      const url = document.createElement('canvas');
      url.width = url.height = px;
      url.getContext('2d').drawImage(canvas, 0, 0);
      pivot.rotation.y = keep;
      renderer.setPixelRatio(ratio);
      home();
      size(w, ch);
      draw();
      return url;
    },
  };
}
