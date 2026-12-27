// Selfie etkisi: kamera yaklaştıkça yakındaki burun, uzaktaki yanaklara göre büyür (perspektif).
// Fotoğrafın 150 cm'den çekildiği, burnun kulaktan 11 cm önde olduğu varsayılır.
// shortcut: yüz derinliği ortalama bir yüz içindir, kişiye özel ölçü gerekirse MediaPipe'ın z değerine geçilir.
const FAR = 150, STEPS = 512;
const ease = (v) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
const depth = (r) => 2.5 * ease(r / 0.35) + 8.5 * ease(r); // burun ucundan geriye, cm
const near = (r, cm) => (FAR + depth(r)) / (cm + depth(r));
/** Yüzün ortasından r kadar uzaktaki nokta, yüz kenarına göre kaç kat büyür. */
export const growth = (r, cm) => near(r, cm) / near(1, cm);

/** Hedefteki uzaklık -> kaynaktaki uzaklık oranı. */
export function table(cm) {
  return Float32Array.from({ length: STEPS + 1 }, (_, i) => {
    const goal = i / STEPS; let r = goal;
    for (let n = 0; n < 8; n++) r = goal / growth(r, cm);
    return 1 / growth(r, cm);
  });
}

/** face: { x, y, rx, ry } piksel. Dönen işlev tuvali verilen uzaklığa göre çizer. */
export function createSelfie(canvas, image, face) {
  const w = canvas.width = 640, h = canvas.height = Math.round((640 * image.height) / image.width);
  const ctx = canvas.getContext('2d', { willReadFrequently: true }), k = w / image.width;
  ctx.drawImage(image, 0, 0, w, h);
  const src = ctx.getImageData(0, 0, w, h), from = src.data;
  const x = face.x * k, y = face.y * k, rx = face.rx * k, ry = face.ry * k;
  return (cm) => {
    const out = new ImageData(new Uint8ClampedArray(from), w, h), to = out.data, t = table(cm);
    for (let py = Math.max(0, Math.ceil(y - ry)); py < Math.min(h - 1, y + ry); py++) {
      for (let px = Math.max(0, Math.ceil(x - rx)); px < Math.min(w - 1, x + rx); px++) {
        const r = Math.hypot((px - x) / rx, (py - y) / ry);
        if (r >= 1) continue;
        const m = t[(r * STEPS) | 0], sx = x + (px - x) * m, sy = y + (py - y) * m;
        const x0 = sx | 0, y0 = sy | 0, a = sx - x0, b = sy - y0, i = (y0 * w + x0) * 4, o = (py * w + px) * 4;
        for (let c = 0; c < 4; c++) to[o + c] = (from[i + c] * (1 - a) + from[i + 4 + c] * a) * (1 - b) + (from[i + w * 4 + c] * (1 - a) + from[i + w * 4 + 4 + c] * a) * b;
      }
    }
    ctx.putImageData(out, 0, 0);
  };
}
