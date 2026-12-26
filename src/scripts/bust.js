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

const tex = new THREE.TextureLoader();
const load = async (name, srgb) => {
  const t = await tex.loadAsync(`/model/${name}.webp`);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = !srgb || !name.startsWith('woman');
  t.anisotropy = 8;
  return t;
};
const uniforms = { uLines: { value: 1 }, uBag: { value: 1 }, uNostril: { value: 1 }, uBlush: { value: 0 } };

function skinMaterial(options) {
  const mat = new THREE.MeshPhysicalMaterial(options);
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj; uniform float uLines, uBag, uNostril, uBlush;')
      // Işık deride yayılır: gölge sınırı kırmızıya döner.
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(
        'reflectedLight.directDiffuse += irradiance *',
        'vec3 sss = vec3(0.4, 0.14, 0.07); reflectedLight.directDiffuse += saturate((dot(geometryNormal, directLight.direction) + sss) / (1.0 + sss)) * directLight.color *'))
      .replace('#include <map_fragment>', `#include <map_fragment>
        // Burun delikleri ışık sızdırmasın.
        vec2 np = vec2(abs(vObj.x + 0.07) - 0.19, vObj.z - 2.28) / vec2(0.12, 0.17);
        diffuseColor.rgb *= 1.0 - uNostril * 0.85 * exp(-dot(np, np)) * smoothstep(1.16, 1.06, vObj.y) * smoothstep(0.84, 0.95, vObj.y);
        // Göz altı torbasının gölgesi.
        float ex = (abs(vObj.x + 0.07) - 0.6) / 0.34, ey = (vObj.y - 1.3 - 0.07 * ex * ex) / 0.075;
        diffuseColor.rgb *= 1.0 - uBag * vec3(0.17, 0.27, 0.22) * exp(-ex * ex - ey * ey) * smoothstep(0.9, 1.4, vObj.z);
        // Yanak, burun ucu ve dudakta canlı renk.
        float cx = abs(vObj.x + 0.07);
        float lip = exp(-pow(cx / 0.42, 4.0) - pow((vObj.y - 0.42) / 0.17, 4.0)) * smoothstep(1.7, 2.1, vObj.z);
        float rosy = exp(-pow((cx - 0.95) / 0.42, 2.0) - pow((vObj.y - 1.0) / 0.4, 2.0)) * smoothstep(0.4, 1.2, vObj.z) + 0.45 * exp(-cx * cx / 0.05 - pow((vObj.y - 1.15) / 0.2, 2.0)) * smoothstep(2.2, 2.5, vObj.z);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.98, 0.72, 0.68), uBlush * rosy * 0.75) * mix(vec3(1.0), vec3(0.9, 0.62, 0.64), uBlush * lip);`)
      // Alın çizgileri: geometri yerine normal bükülür.
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float fx = vObj.x + 0.07, fd = 0.0, fy = vObj.y + 0.05 * cos(fx * 3.0);
        for (int i = 0; i < 3; i++) { float t = (fy - 2.5 - 0.24 * float(i)) / 0.045; fd += t * exp(-t * t); }
        normal = normalize(normal + vec3(0.0, 1.0, 0.0) * fd * uLines * 0.85 * exp(-fx * fx / 0.55) * smoothstep(0.9, 1.6, vObj.z));`);
  };
  return mat;
}

const hairy = (map, extra) => new THREE.MeshStandardMaterial({ map, side: THREE.DoubleSide, roughness: 0.55, ...extra });
const materials = {
  async man() {
    const [normalMap, map, roughnessMap] = await Promise.all([load('head-normal'), load('head-skin', true), load('head-rough')]);
    return [skinMaterial({ map, roughnessMap, roughness: 1.3, specularIntensity: 0.6, normalMap, normalScale: new THREE.Vector2(0.8, 0.8) })];
  },
  async woman() {
    const [skin, eyes, hair, brows, lashes] = await Promise.all(['skin', 'eyes', 'hair', 'brows', 'lashes'].map((n) => load(`woman-${n}`, true)));
    return {
      skin: skinMaterial({ map: skin, color: 0xffece4, roughness: 0.56, specularIntensity: 0.6 }),
      eyes: new THREE.MeshPhysicalMaterial({ map: eyes, color: 0xd9d2ce, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03, alphaTest: 0.5 }),
      hair: hairy(hair, { color: 0xc9a48c, alphaTest: 0.6, roughness: 0.7 }),
      wisps: hairy(hair, { color: 0xc9a48c, transparent: true, depthWrite: false, roughness: 0.7 }), // yumuşak saç çizgisi
      brows: hairy(brows, { emissive: 0x2b170c, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
      lashes: hairy(lashes, { transparent: true, depthWrite: false }),
    };
  },
};

// Ağın her köşesini bölgelerin miktarına göre taşır, normalleri yeniden hesaplar.
function deformable(geo) {
  if (!geo.attributes.normal) geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.array.length), 3));
  const pos = geo.attributes.position, nor = geo.attributes.normal, index = geo.index.array;
  const base = pos.array.slice();
  // UV dikişinde aynı noktadaki köşeler ortak normal alsın.
  const seen = new Map();
  const shared = Array.from({ length: pos.count }, (_, i) => {
    const k = `${base[i * 3].toFixed(4)},${base[i * 3 + 1].toFixed(4)},${base[i * 3 + 2].toFixed(4)}`;
    if (!seen.has(k)) seen.set(k, i);
    return seen.get(k);
  });
  return (a) => {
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
}

async function loadModel(kind) {
  const [gltf, mats] = await Promise.all([new GLTFLoader().loadAsync(kind === 'man' ? '/model/head.glb' : '/model/woman.glb'), materials[kind]()]);
  const group = new THREE.Group(), apply = [];
  gltf.scene.traverse((o) => o.isMesh && group.add(new THREE.Mesh(o.geometry, mats[o.name] || mats[0])));
  if (mats.wisps) group.add(new THREE.Mesh(group.children.find((m) => m.material === mats.hair).geometry, mats.wisps));
  group.children.forEach((m) => {
    const still = [mats.eyes, mats.hair, mats.wisps].includes(m.material);
    m.castShadow = [mats[0], mats.skin, mats.hair].includes(m.material);
    m.receiveShadow = true;
    if (still) m.geometry.computeVertexNormals(); else apply.push(deformable(m.geometry));
  });
  return { group, apply: (a) => apply.forEach((f) => f(a)) };
}

export async function createBust(canvas, kind = 'woman') {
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

  const pivot = new THREE.Group();
  scene.add(pivot);

  const models = {};
  let model, soft = 0, current = '';
  const use = async (next) => {
    model = await (models[next] ??= loadModel(next));
    soft = next === 'woman' ? 0.25 : 0; // kadın modelinde şikâyet hali daha hafif
    uniforms.uNostril.value = soft ? 0 : 1;
    uniforms.uBlush.value = soft ? 1 : 0;
    pivot.clear().add(model.group);
    current = '';
  };
  await use(kind);

  const apply = (amounts) => {
    const a = Object.fromEntries(Object.keys(regions).map((id) => [id, id === 'filler' ? amounts[id] || 0 : soft + (1 - soft) * (amounts[id] || 0)]));
    const sig = JSON.stringify(a);
    if (sig === current) return;
    current = sig;
    uniforms.uLines.value = 1 - a.botox;
    uniforms.uBag.value = 1 - a.eyebag;
    model.apply(a);
  };

  let amounts = {};
  const draw = () => { apply(amounts); renderer.render(scene, camera); };
  const size = (w, h) => { renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const v = new THREE.Vector3();

  return {
    draw,
    async use(next) { await use(next); draw(); },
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
