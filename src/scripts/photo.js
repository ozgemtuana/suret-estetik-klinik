// Fotoğraf aynası. Her şey tarayıcıda; MediaPipe yalnızca fotoğraf seçilince yüklenir.
const W = 800, H = 1000;
let landmarker;
const load = async () => {
  if (landmarker) return landmarker;
  const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
  landmarker = await FaceLandmarker.createFromOptions(await FilesetResolver.forVisionTasks('/mp'), {
    baseOptions: { modelAssetPath: '/mp/face_landmarker.task' }, runningMode: 'IMAGE', numFaces: 1,
  });
  return landmarker;
};

const canvasOf = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) });

// Ters eşleme: her hedef piksel kaynakta nereden okunacak. Etki dairenin kenarında 0 olur.
function warp(src, ops) {
  const { width: w, height: h } = src;
  const out = new ImageData(new Uint8ClampedArray(src.data), w, h);
  for (const { x, y, r, scale = 0, dx = 0, dy = 0, narrow = 0 } of ops) {
    const from = new Uint8ClampedArray(out.data);
    for (let py = Math.max(0, Math.floor(y - r)); py < Math.min(h, y + r); py++) {
      for (let px = Math.max(0, Math.floor(x - r)); px < Math.min(w, x + r); px++) {
        const d = ((px - x) ** 2 + (py - y) ** 2) / r ** 2;
        if (d >= 1) continue;
        const f = (1 - d) ** 2;
        const sx = Math.min(w - 1.001, Math.max(0, x + (px - x) * (1 - scale * f + narrow * f) - dx * f));
        const sy = Math.min(h - 1.001, Math.max(0, y + (py - y) * (1 - scale * f) - dy * f));
        const x0 = sx | 0, y0 = sy | 0, tx = sx - x0, ty = sy - y0, i = (y0 * w + x0) * 4, o = (py * w + px) * 4;
        for (let c = 0; c < 3; c++) {
          const top = from[i + c] * (1 - tx) + from[i + 4 + c] * tx;
          const bot = from[i + w * 4 + c] * (1 - tx) + from[i + w * 4 + 4 + c] * tx;
          out.data[o + c] = top * (1 - ty) + bot * ty;
        }
      }
    }
  }
  return out;
}

// Elips içinde yumuşatma (Safari ctx.filter desteklemediği için küçültüp büyütüyoruz).
function smooth(ctx, { x, y, rx, ry }, amount, light = 0) {
  const w = Math.ceil(rx * 2), h = Math.ceil(ry * 2);
  const small = canvasOf(Math.max(2, w / 9), Math.max(2, h / 9));
  small.getContext('2d').drawImage(ctx.canvas, x - rx, y - ry, w, h, 0, 0, small.width, small.height);
  const soft = canvasOf(w, h), s = soft.getContext('2d');
  s.drawImage(small, 0, 0, w, h);
  if (light) { s.fillStyle = `rgb(255 244 235 / ${light})`; s.fillRect(0, 0, w, h); }
  s.globalCompositeOperation = 'destination-in';
  s.translate(w / 2, h / 2);
  s.scale(1, h / w);
  const fade = s.createRadialGradient(0, 0, 0, 0, 0, w / 2);
  fade.addColorStop(0.4, `rgb(0 0 0 / ${0.8 * amount})`);
  fade.addColorStop(1, 'transparent');
  s.fillStyle = fade;
  s.fillRect(-w / 2, -w / 2, w, w);
  ctx.drawImage(soft, x - rx, y - ry);
}

// Yüz bulunamazsa null döner.
export async function createPhoto(canvas, file) {
  const bitmap = await createImageBitmap(file);
  const k = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  const full = canvasOf(bitmap.width * k, bitmap.height * k);
  full.getContext('2d').drawImage(bitmap, 0, 0, full.width, full.height);
  const found = (await load()).detect(full).faceLandmarks[0];
  if (!found) return null;

  // Yüzü ovalin ortasına yerleştir; fotoğraf yetmezse sığdığı kadarını büyüt.
  const at = (i) => ({ x: found[i].x * full.width, y: found[i].y * full.height });
  const faceH = Math.hypot(at(152).x - at(10).x, at(152).y - at(10).y);
  const ch = Math.min(faceH * 1.85, full.height, full.width / 0.8), cw = ch * 0.8;
  const clamp = (v, max) => Math.max(0, Math.min(max, v));
  const cx = clamp(at(4).x - cw / 2, full.width - cw), cy = clamp(at(4).y - ch * 0.52, full.height - ch);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(full, cx, cy, cw, ch, 0, 0, W, H);
  const original = ctx.getImageData(0, 0, W, H);

  const p = (i) => ({ x: ((at(i).x - cx) / cw) * W, y: ((at(i).y - cy) / ch) * H });
  const mid = (a, b) => ({ x: (p(a).x + p(b).x) / 2, y: (p(a).y + p(b).y) / 2 });
  const face = Math.hypot(p(454).x - p(234).x, p(454).y - p(234).y);
  const lips = Math.abs(p(291).x - p(61).x);

  const paint = (v) => {
    const ops = [];
    if (v.filler) ops.push({ ...mid(13, 14), r: lips * 0.72, scale: 0.24 * v.filler });
    if (v.nose) ops.push({ ...mid(1, 4), r: face * 0.2, narrow: 0.3 * v.nose, dy: -face * 0.014 * v.nose }, { ...mid(6, 197), r: face * 0.13, narrow: 0.2 * v.nose });
    if (v.masseter) for (const i of [172, 397]) ops.push({ ...p(i), r: face * 0.32, dx: (p(1).x - p(i).x) * 0.085 * v.masseter });
    if (v.lift) for (const i of [205, 425]) ops.push({ ...p(i), r: face * 0.26, dy: -face * 0.04 * v.lift, dx: (p(i).x - p(1).x) * 0.05 * v.lift });
    if (v.eyelid) for (const [a, b] of [[159, 145], [386, 374]]) ops.push({ ...mid(a, b), r: face * 0.12, scale: 0.17 * v.eyelid });
    ctx.putImageData(ops.length ? warp(original, ops) : original, 0, 0);
    if (v.eyebag) for (const i of [230, 450]) smooth(ctx, { x: p(i).x, y: p(i).y + face * 0.012, rx: face * 0.12, ry: face * 0.055 }, v.eyebag, 0.12);
    if (v.botox) smooth(ctx, { ...mid(10, 9), rx: face * 0.36, ry: face * 0.15 }, v.botox);
    if (v.lift) for (const [a, b] of [[205, 61], [425, 291]]) smooth(ctx, { ...mid(a, b), rx: face * 0.07, ry: face * 0.1 }, v.lift * 0.6);
  };

  const spots = {
    nose: [[mid(1, 6), 0.15, 0.24]], eyelid: [[mid(159, 105), 0.14, 0.08], [mid(386, 334), 0.14, 0.08]],
    masseter: [[p(172), 0.1, 0.2], [p(397), 0.1, 0.2]], gum: [[mid(13, 14), 0.2, 0.06]],
    eyebag: [[p(230), 0.13, 0.055], [p(450), 0.13, 0.055]], botox: [[mid(10, 9), 0.36, 0.14]],
    filler: [[mid(13, 14), 0.24, 0.11]], lift: [[p(205), 0.14, 0.2], [p(425), 0.14, 0.2]],
  };
  const zoom = { nose: 0.62, eyelid: 0.5, masseter: 1.25, eyebag: 0.5, botox: 0.95, filler: 0.62, lift: 1.1 };

  let amounts = {};
  return {
    set(next) { amounts = next; paint(amounts); },
    resize() {},
    anchors: (id) => spots[id].map(([c, rx, ry]) => ({ x: (c.x / W) * 100, y: (c.y / H) * 100, rx: ((rx * face) / W) * 100, ry: ((ry * face) / H) * 100 })),
    thumb(id, amount, px = 180) {
      paint({ ...amounts, [id]: amount });
      const size = zoom[id] * face, both = ['masseter', 'lift', 'eyelid', 'eyebag'].includes(id);
      const c = id === 'eyelid' || id === 'eyebag' ? spots[id][0][0] : both ? { x: p(1).x, y: spots[id][0][0].y } : spots[id][0][0];
      const out = canvasOf(px, px);
      out.getContext('2d').drawImage(canvas, clamp(c.x - size / 2, W - size), clamp(c.y - size / 2, H - size), size, size, 0, 0, px, px);
      paint(amounts);
      return out;
    },
  };
}
