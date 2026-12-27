// Fotoğraf aynası. Her şey tarayıcıda; MediaPipe yalnızca fotoğraf seçilince yüklenir.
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
        for (let c = 0; c < 4; c++) {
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
  const cx = clamp(at(4).x - cw / 2, full.width - cw), cy = clamp(at(4).y - ch * 0.52, full.height - ch);
  return face(canvas, full, at, [cx, cy, cw, ch], 800, 1000);
}

// Sitenin hazır portresi: yüz noktaları önceden ölçüldü, MediaPipe yüklenmez.
export async function createPortrait(canvas, kind) {
  const img = new Image();
  img.src = `/img/${kind}/portrait.webp`;
  const [points] = await Promise.all([fetch(`/model/${kind}-face.json`).then((r) => r.json()), img.decode()]);
  const w = img.naturalWidth, h = img.naturalHeight;
  return face(canvas, img, (i) => ({ x: points[i][0] * w, y: points[i][1] * h }), [0, 0, w, h], w, h, true);
}

// 360 derece görünümün bir karesi. fade: 0-1 etkinin gücü, yaw: başın açısı (radyan), size: önden yüz genişliği (piksel).
export const createFrame = (canvas, img, points, fade, yaw, size) => face(canvas, img, (i) => ({ x: points[i][0] * img.width, y: points[i][1] * img.height }), [0, 0, img.width, img.height], img.width, img.height, true, fade, yaw, size);

const clamp = (v, max) => Math.max(0, Math.min(max, v));

// flaws: hazır portrede "şu anki hal" hafif şikâyetli başlar ki fark görülebilsin.
function face(canvas, full, at, [cx, cy, cw, ch], W, H, flaws = false, fade = 1, yaw = 0, size = 0) {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(full, cx, cy, cw, ch, 0, 0, W, H);
  const original = ctx.getImageData(0, 0, W, H);

  const p = (i) => ({ x: ((at(i).x - cx) / cw) * W, y: ((at(i).y - cy) / ch) * H });
  const mid = (a, b) => ({ x: (p(a).x + p(b).x) / 2, y: (p(a).y + p(b).y) / 2 });
  const width = size || Math.hypot(p(454).x - p(234).x, p(454).y - p(234).y);
  const lips = Math.max(Math.abs(p(291).x - p(61).x), size * 0.27);

  // Baş dönünce: cos önden görünen, side profilde görünen pay (işareti burnun baktığı yön). Uzak yanak kaybolur.
  const cos = Math.max(0, Math.cos(yaw)), side = -Math.sin(yaw), turned = Math.abs(side);
  const far = clamp(1.6 - turned * 2.4, 1);
  const pair = (right, left) => [[right, yaw > 0 ? far : 1], [left, yaw < 0 ? far : 1]].filter(([, k]) => k > 0);
  const narrowed = 1 - 0.7 * turned ** 3;
  const nearBrow = p(yaw > 0 ? 334 : 105);
  const brows = (a) => ({ x: a.x + (nearBrow.x - a.x) * turned * 0.6, y: a.y });

  // Alın çizgisi ve göz altı gölgesi, yalnızca hazır portrede.
  const drawFlaws = (v) => {
    const u = width / 100;
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    ctx.lineCap = 'round';
    const top = brows(p(10)), brow = p(9), wide = narrowed;
    for (const [k, half] of [[0.36, 19], [0.55, 25], [0.73, 16]]) {
      const y = top.y + (brow.y - top.y) * k;
      for (const [off, color] of [[0, `rgb(96 48 36 / ${0.052 * (fade - v.botox)})`], [0.9, `rgb(255 236 222 / ${0.04 * (fade - v.botox)})`]]) {
        for (let n = 4; n > 0; n--) {
          ctx.strokeStyle = color; ctx.lineWidth = n * u * 0.38;
          ctx.beginPath(); ctx.moveTo(top.x - half * wide * u * (0.8 + n * 0.05), y + (off + 1.4) * u); ctx.quadraticCurveTo(top.x, y + (off - 1.8) * u, top.x + half * wide * u * (0.8 + n * 0.05), y + (off + 1.1) * u); ctx.stroke();
        }
      }
    }
    for (const [i, k] of pair(230, 450)) {
      const { x, y } = p(i);
      ctx.save(); ctx.translate(x, y + 3.2 * u); ctx.scale(Math.max(0.5, narrowed), 0.32);
      const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 12 * u);
      shade.addColorStop(0, `rgb(96 52 70 / ${0.36 * Math.max(0.5, narrowed) * k * (fade - v.eyebag)})`); shade.addColorStop(1, 'transparent');
      ctx.fillStyle = shade; ctx.fillRect(-13 * u, -13 * u, 26 * u, 26 * u); ctx.restore();
    }
    ctx.restore();
  };

  const paint = (chosen) => {
    const v = { nose: 0, eyelid: 0, masseter: 0, eyebag: 0, botox: 0, filler: 0, lift: 0, ...chosen };
    if (flaws) for (const id of ['nose', 'eyelid', 'masseter', 'lift', 'filler']) v[id] = v[id] * 1.4 - 0.4;
    if (fade < 1) for (const id in v) v[id] *= fade;
    const ops = [];
    if (v.filler) ops.push({ ...mid(13, 14), r: lips * 0.72, scale: 0.24 * v.filler, dx: side * width * 0.022 * v.filler });
    if (v.nose) ops.push({ ...mid(1, 4), r: width * 0.2, narrow: 0.3 * cos * v.nose, dx: -side * width * 0.03 * v.nose, dy: -width * (0.014 + turned * 0.016) * v.nose }, { ...mid(6, 197), r: width * 0.13, narrow: 0.2 * cos * v.nose, dx: -side * width * 0.026 * v.nose });
    if (v.masseter) for (const [i, k] of pair(172, 397)) ops.push({ ...p(i), r: width * 0.32, dx: (p(1).x - p(i).x) * 0.085 * k * v.masseter, dy: -turned * width * 0.045 * k * v.masseter });
    if (v.lift) for (const [i, k] of pair(205, 425)) ops.push({ ...p(i), r: width * 0.26, dy: -width * 0.04 * k * v.lift, dx: (p(i).x - p(1).x) * 0.05 * k * v.lift });
    if (v.eyelid) for (const [[a, b], k] of pair([159, 145], [386, 374])) ops.push({ ...mid(a, b), r: width * 0.12, scale: 0.2 * k * v.eyelid });
    ctx.putImageData(ops.length ? warp(original, ops) : original, 0, 0);
    if (v.eyebag) for (const [i, k] of pair(230, 450)) smooth(ctx, { x: p(i).x, y: p(i).y + width * 0.012, rx: width * 0.12 * Math.max(0.5, narrowed), ry: width * 0.055 }, k * v.eyebag * (flaws ? 0.5 : 1), 0.12);
    if (flaws) drawFlaws(v);
    if (v.botox) smooth(ctx, { ...brows(mid(10, 9)), rx: width * 0.36 * narrowed, ry: width * 0.15 }, v.botox * (flaws ? 0.25 : 1));
    if (v.lift > 0) for (const [[a, b], k] of pair([205, 61], [425, 291])) smooth(ctx, { ...mid(a, b), rx: width * 0.07, ry: width * 0.1 }, k * v.lift * 0.6);
  };

  const spots = {
    nose: [[mid(1, 6), 0.15, 0.24]], eyelid: pair([159, 105], [386, 334]).map(([[a, b]]) => [mid(a, b), 0.14, 0.08]),
    masseter: pair(172, 397).map(([i]) => [p(i), 0.1, 0.2]), gum: [[mid(13, 14), 0.2, 0.06]],
    eyebag: pair(230, 450).map(([i]) => [p(i), 0.13, 0.055]), botox: [[brows(mid(10, 9)), 0.36 * narrowed, 0.14]],
    filler: [[mid(13, 14), 0.24, 0.11]], lift: pair(205, 425).map(([i]) => [p(i), 0.14, 0.2]),
  };
  const zoom = { nose: 0.62, eyelid: 0.5, masseter: 1.25, eyebag: 0.5, botox: 0.95, filler: 0.62, lift: 1.1 };

  let amounts = {};
  return {
    point: p,
    set(next) { amounts = next; paint(amounts); },
    resize() {},
    anchors: (id) => spots[id].map(([c, rx, ry]) => ({ x: (c.x / W) * 100, y: (c.y / H) * 100, rx: ((rx * width) / W) * 100, ry: ((ry * width) / H) * 100 })),
    thumb(id, amount, px = 180) {
      paint({ ...amounts, [id]: amount });
      const size = zoom[id] * width, both = ['masseter', 'lift', 'eyelid', 'eyebag'].includes(id);
      const c = id === 'eyelid' || id === 'eyebag' ? spots[id][0][0] : both ? { x: p(1).x, y: spots[id][0][0].y } : spots[id][0][0];
      const out = canvasOf(px, px);
      out.getContext('2d').drawImage(canvas, clamp(c.x - size / 2, W - size), clamp(c.y - size / 2, H - size), size, size, 0, 0, px, px);
      paint(amounts);
      return out;
    },
  };
}
