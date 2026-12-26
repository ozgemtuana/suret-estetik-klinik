// Fotoğraf üzerinde estetik benzetimi. Her şey tarayıcıda; MediaPipe yalnızca fotoğraf seçilince yüklenir.
let landmarker;
const load = async () => {
  if (landmarker) return landmarker;
  const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
  landmarker = await FaceLandmarker.createFromOptions(await FilesetResolver.forVisionTasks('/mp'), {
    baseOptions: { modelAssetPath: '/mp/face_landmarker.task' }, runningMode: 'IMAGE', numFaces: 1,
  });
  return landmarker;
};

// Ters eşleme: her hedef piksel kaynakta nereden okunacak. falloff kenarda 0 olur.
export function warp(src, ops) {
  const { width: w, height: h, data } = src;
  const out = new ImageData(new Uint8ClampedArray(data), w, h);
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
  const small = new OffscreenCanvas(Math.max(2, w / 9), Math.max(2, h / 9));
  small.getContext('2d').drawImage(ctx.canvas, x - rx, y - ry, w, h, 0, 0, small.width, small.height);
  const soft = new OffscreenCanvas(w, h), s = soft.getContext('2d');
  s.drawImage(small, 0, 0, w, h);
  s.globalCompositeOperation = 'destination-in';
  s.translate(w / 2, h / 2);
  s.scale(1, h / w);
  const fade = s.createRadialGradient(0, 0, 0, 0, 0, w / 2);
  fade.addColorStop(0.45, `rgb(0 0 0 / ${0.85 * amount})`);
  fade.addColorStop(1, 'transparent');
  s.fillStyle = fade;
  s.fillRect(-w / 2, -w / 2, w, w);
  if (light) { s.setTransform(1, 0, 0, 1, 0, 0); s.globalCompositeOperation = 'source-atop'; s.fillStyle = `rgb(255 244 235 / ${light * amount})`; s.fillRect(0, 0, w, h); }
  ctx.drawImage(soft, x - rx, y - ry);
}

export function init(root) {
  const $ = (s) => root.querySelector(s);
  const canvas = $('canvas'), ctx = canvas.getContext('2d', { willReadFrequently: true });
  const text = JSON.parse(root.dataset.text), areas = JSON.parse(root.dataset.areas);
  const sliders = [...root.querySelectorAll('input[type=range]')];
  const money = new Intl.NumberFormat(root.dataset.lang, { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 });
  let original, p, queued = false, holding = false;

  const render = () => {
    queued = false;
    if (!original) return;
    if (holding) return ctx.putImageData(original, 0, 0);
    const v = Object.fromEntries(sliders.map((s) => [s.dataset.id, s.value / 100]));
    const face = Math.hypot(p(454).x - p(234).x, p(454).y - p(234).y);
    const mid = (a, b) => ({ x: (p(a).x + p(b).x) / 2, y: (p(a).y + p(b).y) / 2 });
    const ops = [];
    if (v.filler) ops.push({ ...mid(13, 14), r: Math.abs(p(291).x - p(61).x) * 0.72, scale: 0.22 * v.filler });
    if (v.nose) ops.push({ ...mid(1, 4), r: face * 0.2, narrow: 0.28 * v.nose, dy: -face * 0.012 * v.nose });
    if (v.masseter) for (const i of [172, 397]) ops.push({ ...p(i), r: face * 0.3, dx: (p(1).x - p(i).x) * 0.11 * v.masseter });
    if (v.lift) for (const i of [205, 425]) ops.push({ ...p(i), r: face * 0.25, dy: -face * 0.035 * v.lift, dx: (p(i).x - p(1).x) * 0.04 * v.lift });
    if (v.eyelid) for (const [a, b] of [[159, 145], [386, 374]]) ops.push({ ...mid(a, b), r: face * 0.11, scale: 0.16 * v.eyelid });
    ctx.putImageData(warp(original, ops), 0, 0);
    if (v.eyebag) for (const i of [230, 450]) smooth(ctx, { x: p(i).x, y: p(i).y + face * 0.01, rx: face * 0.11, ry: face * 0.05 }, v.eyebag, 0.18);
    if (v.botox) smooth(ctx, { ...mid(10, 9), rx: face * 0.32, ry: face * 0.16 }, v.botox);
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(render); } };

  const update = () => {
    const ids = sliders.filter((s) => +s.value).map((s) => s.dataset.id);
    $('.total').textContent = ids.length ? [0, 1].map((i) => money.format(ids.reduce((sum, id) => sum + areas[id][3][i], 0))).join(' - ') : '-';
    $('.go').href = root.dataset.booking + (ids.length ? `?islem=${ids[0]}` : '');
    queue();
  };

  $('input[type=file]').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    $('.status').textContent = text.loading;
    try {
      const bitmap = await createImageBitmap(file);
      const k = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.round(bitmap.width * k);
      canvas.height = Math.round(bitmap.height * k);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const found = (await load()).detect(canvas).faceLandmarks[0];
      $('.work').hidden = !found;
      $('.status').textContent = found ? '' : text.noface;
      if (!found) return;
      original = ctx.getImageData(0, 0, canvas.width, canvas.height);
      p = (i) => ({ x: found[i].x * canvas.width, y: found[i].y * canvas.height });
      sliders.forEach((s) => (s.value = 0));
      update();
    } catch (err) {
      console.error(err);
      $('.status').textContent = text.error;
    }
  });
  sliders.forEach((s) => s.addEventListener('input', update));
  $('.reset').addEventListener('click', () => { sliders.forEach((s) => (s.value = 0)); update(); });
  const hold = (on) => { holding = on; queue(); };
  const btn = $('.hold');
  btn.addEventListener('pointerdown', () => hold(true));
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) btn.addEventListener(ev, () => hold(false));
  btn.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') hold(true); });
  btn.addEventListener('keyup', () => hold(false));
}
