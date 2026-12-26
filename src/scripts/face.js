import * as THREE from 'three';

const g = (x, y, cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
const pair = (x, y, cx, cy, sx, sy) => g(x, y, cx, cy, sx, sy) + g(x, y, -cx, cy, sx, sy);
const clamp = THREE.MathUtils.clamp;

// Badem göz: u = göz merkezinden yatay uzaklık (-1..1).
const eye = (x, y) => {
  const u = (Math.abs(x) - 0.32) / 0.115;
  const arc = Math.max(0, 1 - u * u);
  return { u, upper: y - (0.115 + 0.042 * arc), lower: y - (0.115 - 0.028 * arc), arc };
};
const line = (d, w) => Math.exp(-((d / w) ** 2));
const lids = (x, y) => {
  const e = eye(x, y);
  return Math.sqrt(e.arc) * (0.022 * line(e.upper, 0.014) + 0.012 * line(e.lower, 0.012) - 0.012 * line(e.upper - 0.035, 0.012));
};

// Birim küre yönünü büst yüzeyine taşır. v: seçilen görünümler (0 = şu anki).
function shape(x, y, z, v) {
  const front = clamp(z * 2.2, 0, 1);
  let f = -0.1 * pair(x, y, 0.32, 0.12, 0.17, 0.1) + 0.045 * pair(x, y, 0.3, 0.27, 0.24, 0.06);
  f += 0.06 * pair(x, y, 0.32, 0.11, 0.1, 0.05);                       // göz
  f += (v.eyelid ? 0 : 0.03) * pair(x, y, 0.33, 0.18, 0.11, 0.028);    // sarkan kapak
  f += (v.eyebag ? 0 : 0.035) * pair(x, y, 0.31, 0.01, 0.11, 0.035);   // torba
  if (!v.botox) f -= 0.014 * [0.45, 0.54, 0.63].reduce((s, row) => s + g(x, y, 0, row, 0.3, 0.012), 0);
  const ramp = clamp((0.17 - y) / 0.36, 0, 1);
  const under = y < -0.19 ? Math.exp(-(((y + 0.19) / 0.045) ** 2)) : 1;
  f += THREE.MathUtils.smoothstep(0.27 - y, 0, 0.16) * (0.04 + 0.19 * ramp) * Math.exp(-((x / (0.06 + 0.03 * ramp)) ** 2)) * under;
  f += lids(x, y);
  if (!v.nose) f += 0.055 * g(x, y, 0, -0.01, 0.07, 0.065);            // kemer
  if (v.nose === 2) f += 0.05 * g(x, y, 0, -0.16, 0.07, 0.05);         // kalkık uç
  f += 0.05 * pair(x, y, 0.085, -0.2, 0.05, 0.04);
  const lip = [0.75, 1.25, 1.8][v.filler || 0];
  f += lip * (0.05 * g(x, y, 0, -0.41, 0.19, 0.036) + 0.06 * g(x, y, 0, -0.505, 0.16, 0.042));
  f -= 0.035 * g(x, y, 0, -0.455, 0.22, 0.012);
  f += (v.lift ? 0.09 : 0.03) * pair(x, y, 0.5, -0.06, 0.17, 0.11);
  f += 0.09 * g(x, y, 0, -0.76, 0.2, 0.12);                            // çene ucu
  const low = y < 0 ? y * y : 0;
  const jaw = 1 - low * (v.masseter ? 0.42 : 0.24);
  return [x * 0.82 * jaw, y * 1.14, z * 0.92 * (z > 0 ? 1 - low * 0.12 : 1) + f * front];
}

export function init(root) {
  const areas = JSON.parse(root.dataset.areas);
  const points = JSON.parse(root.dataset.points);
  const lang = root.dataset.lang;
  const money = new Intl.NumberFormat(lang, { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 });
  const range = ([a, b]) => `${money.format(a)} - ${money.format(b)}`;
  const $ = (s) => root.querySelector(s);
  const chosen = {};
  let active = null;
  let draw = () => {};
  let paint = () => {};

  const show = (id) => {
    active = id;
    const [, title, text, price, looks] = areas[id];
    $('.info h3').textContent = title;
    $('.text').textContent = text;
    $('.price').textContent = range(price);
    $('.looks').innerHTML = looks.map((name, i) => `<label class="look"><input type="radio" name="look" value="${i}"${(chosen[id] || 0) === i ? ' checked' : ''}>${name}</label>`).join('');
    $('.info').hidden = false;
    root.querySelectorAll('.list button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    paint();
  };

  const plan = () => {
    const ids = Object.keys(areas).filter((id) => chosen[id]);
    $('.plan ul').replaceChildren(...ids.map((id) => {
      const li = document.createElement('li');
      li.textContent = `${areas[id][1]}: ${areas[id][4][chosen[id]]}`;
      return li;
    }));
    $('.empty').hidden = ids.length > 0;
    $('.sum').hidden = !ids.length;
    if (!ids.length) return;
    $('.total').textContent = range([0, 1].map((i) => ids.reduce((s, id) => s + areas[id][3][i], 0)));
    $('.sum a').href = `${root.dataset.booking}?islem=${ids[0]}`;
  };

  // Temsilî randevu günü: bugünden bir hafta sonrası.
  $('.slot').textContent = new Date(Date.now() + 7 * 864e5).toLocaleDateString(lang, { day: 'numeric', month: 'long' });
  root.addEventListener('click', (e) => {
    const id = e.target.closest('.list button')?.dataset.id;
    if (id) show(id);
  });
  root.addEventListener('change', (e) => {
    if (e.target.name !== 'look') return;
    chosen[active] = Number(e.target.value);
    plan();
    paint();
  });

  // Buradan sonrası 3D. WebGL yoksa liste ve plan yine çalışır.
  const canvas = $('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 4 / 5, 0.1, 50);
  camera.position.set(0, -0.35, 7);
  scene.add(new THREE.HemisphereLight(0xfff8ec, 0x1f3d32, 1.3));
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(-3, 2.5, 3);
  const rim = new THREE.DirectionalLight(0xc9a45c, 1.4);
  rim.position.set(4, 1, -2);
  scene.add(key, rim);

  const bust = new THREE.Group();
  scene.add(bust);
  const geo = new THREE.SphereGeometry(1, 320, 320);
  const base = geo.attributes.position.array.slice();
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(base.length), 3));
  const porcelain = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.55 });
  const head = new THREE.Mesh(geo, porcelain);
  const stone = new THREE.MeshStandardMaterial({ color: 0xe9e0d0, roughness: 0.6 });
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.46, 0.9, 48), stone);
  neck.position.set(0, -1.25, -0.12);
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), stone);
  shoulders.scale.set(1.5, 0.55, 0.7);
  shoulders.position.set(0, -2.1, -0.12);
  bust.add(head, neck, shoulders);
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.055, 16, 40), stone);
    ear.position.set(side * 0.8, -0.02, -0.1);
    ear.rotation.y = side * 1.35;
    ear.scale.set(0.8, 1.45, 0.7);
    bust.add(ear);
  }

  const ivory = new THREE.Color(0xeee6d8), rose = new THREE.Color(0xc4877c), ink = new THREE.Color(0x8d7a68), gold = new THREE.Color(0xc9a45c), white = new THREE.Color(0xfbf8f2), iris = new THREE.Color(0x4d6156), c = new THREE.Color();
  paint = () => {
    const pos = geo.attributes.position, col = geo.attributes.color;
    for (let i = 0; i < pos.count; i++) {
      const [x, y, z] = [base[i * 3], base[i * 3 + 1], base[i * 3 + 2]];
      pos.setXYZ(i, ...shape(x, y, z, chosen));
      c.copy(ivory);
      if (z > 0) {
        const full = [1, 1.18, 1.4][chosen.filler || 0];
        const arc = Math.max(0, 1 - (x / 0.2) ** 2);
        const top = -0.455 + full * (0.058 * arc - 0.014 * Math.exp(-((x / 0.035) ** 2)));
        const bottom = -0.455 - full * 0.075 * arc;
        if (arc > 0) c.lerp(rose, 0.85 * THREE.MathUtils.smoothstep(Math.min(top - y, y - bottom), -0.008, 0.008));
        c.lerp(ink, arc * line(y + 0.455, 0.006));
        const e = eye(x, y);
        c.lerp(ink, clamp(pair(x, y, 0.31, 0.27 + 0.01 * pair(x, y, 0.33, 0.27, 0.1, 1), 0.14, 0.018), 0, 0.75));
        if (e.arc > 0) {
          if (e.upper < 0 && e.lower > 0) c.lerp(white, 0.6).lerp(iris, clamp(1.6 - Math.hypot(e.u * 0.115, y - 0.122) / 0.022, 0, 1));
          c.lerp(ink, Math.sqrt(e.arc) * clamp(line(e.upper, 0.007) + 0.45 * line(e.lower, 0.006), 0, 1));
        }
        if (active) c.lerp(gold, 0.6 * g(Math.abs(x), y, Math.abs(points[active][0]), points[active][1], 0.14, 0.1));
      }
      col.setXYZ(i, c.r, c.g, c.b);
    }
    pos.needsUpdate = col.needsUpdate = true;
    geo.computeVertexNormals();
    draw();
  };

  // Yalnızca değişiklik olunca çizer: sürekli animasyon yok (performans ve reduced-motion).
  draw = () => renderer.render(scene, camera);
  new ResizeObserver(() => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    draw();
  }).observe(canvas);
  paint();

  root.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { bust.rotation.y = Number(b.dataset.view); draw(); }));
  const ray = new THREE.Raycaster();
  let startX = null, startRot = 0, moved = false;
  canvas.addEventListener('pointerdown', (e) => { startX = e.clientX; startRot = bust.rotation.y; moved = false; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointercancel', () => { startX = null; });
  canvas.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) moved = true;
    if (moved) { bust.rotation.y = clamp(startRot + dx * 0.01, -1.5, 1.5); draw(); }
  });
  canvas.addEventListener('pointerup', (e) => {
    startX = null;
    if (moved) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const hit = ray.intersectObject(head)[0];
    if (!hit) return;
    const [x, y] = [base[hit.face.a * 3], base[hit.face.a * 3 + 1]];
    const dist = ([px, py]) => Math.hypot(Math.abs(x) - Math.abs(px), y - py);
    show(Object.keys(points).reduce((a, b) => (dist(points[b]) < dist(points[a]) ? b : a)));
  });
}
