import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Yalnızca değişiklik olunca çizer: sürekli animasyon yok (performans ve reduced-motion).
export function init(root) {
  const canvas = root.querySelector('canvas');
  const select = root.querySelector('select');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 4 / 3, 0.1, 100);
  camera.position.set(0, 9.5, 9.5);
  camera.lookAt(0, -0.3, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6b5f4a, 2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(3, 8, 6);
  scene.add(sun);

  const jaw = new THREE.Group();
  scene.add(jaw);
  const arch = (a) => new THREE.Vector3(Math.sin(a) * 3.4, 0, Math.cos(a) * 3.6 - 1);
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 21 }, (_, i) => arch((i / 20 - 0.5) * 4)));
  const gum = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.5, 20), new THREE.MeshStandardMaterial({ color: 0xc98883, roughness: 0.6 }));
  gum.position.y = -0.55;
  jaw.add(gum);

  // genişlik, yükseklik, derinlik: ortadan arkaya (kesici, köpek, küçük azı, azı)
  const sizes = [[.36,.95,.3],[.38,.92,.32],[.46,1.05,.46],[.5,.82,.58],[.52,.8,.6],[.72,.7,.72],[.7,.68,.72],[.64,.64,.68]];
  const order = [...[...sizes].reverse(), ...sizes];
  const total = order.reduce((s, d) => s + d[0], 0);
  let run = 0;
  const teeth = [...select.options].slice(1).map((o, i) => {
    const [w, h, d] = order[i];
    const u = (run + w / 2) / total;
    run += w;
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w * 0.93, h, d, 4, Math.min(w, d) * 0.35),
      new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.28 }));
    const pos = curve.getPointAt(u), tan = curve.getTangentAt(u);
    mesh.position.set(pos.x, h / 2 - 0.3, pos.z);
    mesh.rotation.y = Math.atan2(-tan.z, tan.x);
    mesh.userData.id = o.value;
    jaw.add(mesh);
    return mesh;
  });

  const draw = () => renderer.render(scene, camera);
  const resize = () => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    draw();
  };
  new ResizeObserver(resize).observe(canvas);

  const x = JSON.parse(root.dataset.x);
  const result = root.querySelector('.result');
  const info = root.querySelector('.info');
  const file = root.querySelector('input[type=file]');
  file.addEventListener('change', () => {
    const f = file.files[0];
    if (!f?.type.startsWith('image/')) return;
    const img = result.querySelector('img');
    URL.revokeObjectURL(img.src);
    img.src = URL.createObjectURL(f);
    result.hidden = false;
    sync();
  });
  result.addEventListener('click', (e) => {
    const n = e.target.dataset.n;
    if (n) { select.value = n; sync(); }
  });
  // Temsilî randevu günü: bugünden bir hafta sonrası.
  const slot = new Date(Date.now() + 7 * 864e5).toLocaleDateString(root.dataset.lang, { day: 'numeric', month: 'long' });

  const sync = () => {
    const found = result.hidden ? null : x.findings[select.value];
    info.hidden = !found;
    if (found) {
      info.querySelector('h3').textContent = `${root.dataset.tooth} ${select.value}: ${found[0]} (${found[1]})`;
      info.querySelector('.price').textContent = `${x.price}: ${found[2]}. ${x.call}`;
      info.querySelector('.slot').textContent = `${x.slot}: ${slot}, 14:00`;
    }
    for (const m of teeth) {
      const flagged = !result.hidden && x.findings[m.userData.id];
      m.material.color.set(m.userData.id === select.value ? 0xc9a45c : flagged ? 0xd9776b : 0xf4efe2);
    }
    root.querySelector('fieldset').disabled = !select.value;
    const q = new URLSearchParams();
    if (select.value) { q.set('tooth', select.value); q.set('op', root.querySelector('[name=op]:checked').value); }
    root.querySelector('.go').href = root.dataset.contact + (select.value ? `?${q}` : '');
    draw();
  };
  root.addEventListener('change', sync);

  const ray = new THREE.Raycaster();
  let startX = null, startRot = 0, moved = false;
  canvas.addEventListener('pointerdown', (e) => { startX = e.clientX; startRot = jaw.rotation.y; moved = false; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) moved = true;
    if (moved) { jaw.rotation.y = THREE.MathUtils.clamp(startRot + dx * 0.01, -1.4, 1.4); draw(); }
  });
  canvas.addEventListener('pointercancel', () => { startX = null; });
  canvas.addEventListener('pointerup', (e) => {
    startX = null;
    if (moved) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const hit = ray.intersectObjects(teeth)[0];
    if (hit) { select.value = hit.object.userData.id; sync(); }
  });
}
