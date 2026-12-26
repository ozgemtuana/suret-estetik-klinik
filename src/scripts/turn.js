// Portreyi üç boyutlu çevirir: derinlik haritası (açık = öne yakın) düz bir ağı yüz biçimine sokar, portrenin kendisi üstüne giydirilir.
import { WebGLRenderer, PerspectiveCamera, Scene, Group, Mesh, PlaneGeometry, MeshBasicMaterial, CanvasTexture, SRGBColorSpace, Vector3, MathUtils } from 'three';

export const LIMIT = 0.45; // shortcut: tek fotoğraftan derinlik çıkar, yanlar görünmez; tam tur için çok açılı çekim gerekir
const NEAR = 0.15, FAR = -0.45, PIVOT = -0.12, CAMERA = 2.4, GRID = 220;

const readDepth = async (kind) => {
  const img = new Image();
  img.src = `/model/${kind}-depth.webp`;
  await img.decode();
  const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const { data, width: w, height: h } = ctx.getImageData(0, 0, c.width, c.height);
  // u, v: 0-1 arası görsel konumu; komşu dört pikselin ortalaması
  return (u, v) => {
    const x = MathUtils.clamp(u * w - 0.5, 0, w - 1.001), y = MathUtils.clamp(v * h - 0.5, 0, h - 1.001);
    const x0 = x | 0, y0 = y | 0, tx = x - x0, ty = y - y0, at = (i, j) => data[((y0 + j) * w + x0 + i) * 4];
    const d = (at(0, 0) * (1 - tx) + at(1, 0) * tx) * (1 - ty) + (at(0, 1) * (1 - tx) + at(1, 1) * tx) * ty;
    return FAR + (d / 255) * (NEAR - FAR);
  };
};

export function createTurn(canvas, source) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  const camera = new PerspectiveCamera(MathUtils.radToDeg(2 * Math.atan(0.5 / CAMERA)), 1, 0.1, 10);
  camera.position.z = CAMERA;
  const texture = new CanvasTexture(source);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  const mesh = new Mesh(new PlaneGeometry(1, 1, GRID, GRID), new MeshBasicMaterial({ map: texture, transparent: true, alphaTest: 0.04 }));
  const head = new Group(), scene = new Scene();
  mesh.position.z = -PIVOT;
  head.position.z = PIVOT;
  head.add(mesh);
  scene.add(head);

  let depth;
  // Nokta, kameraya giden çizgi üzerinde öne gelir; böylece açı 0 iken görüntü portreyle birebir aynıdır.
  const place = (u, v, to) => {
    const z = depth(u, v), k = (CAMERA - z) / CAMERA;
    return to.set((u - 0.5) * k, (0.5 - v) * k, z);
  };
  const render = () => { head.updateMatrixWorld(); renderer.render(scene, camera); };
  return {
    async use(kind) {
      depth = await readDepth(kind);
      const { position, uv } = mesh.geometry.attributes, p = new Vector3();
      for (let i = 0; i < position.count; i++) { place(uv.getX(i), 1 - uv.getY(i), p); position.setXYZ(i, p.x, p.y, p.z); }
      position.needsUpdate = true;
      mesh.geometry.computeBoundingSphere();
    },
    refresh() { texture.needsUpdate = true; render(); },
    resize() {
      renderer.setPixelRatio(Math.min(2, devicePixelRatio));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      render();
    },
    get angle() { return head.rotation.y; },
    set angle(a) { head.rotation.y = MathUtils.clamp(a, -LIMIT, LIMIT); render(); },
    // Portre üzerindeki işaretin (yüzde) dönmüş yüzdeki yeri
    project(a) {
      const p = mesh.localToWorld(place(a.x / 100, a.y / 100, new Vector3())).project(camera);
      return { ...a, x: (p.x + 1) * 50, y: (1 - p.y) * 50, rx: a.rx * Math.cos(head.rotation.y) };
    },
  };
}
