// 360 derece görünüm: aynı kişinin 4 derecelik adımlarla 90 karesi. Yüzün göründüğü karelerde seçilen işlem de uygulanır.
import { createFrame } from './photo.js';

const COUNT = 90, STEP = 360 / COUNT;
const load = async (src) => { const img = new Image(); img.src = src; await img.decode(); return img; };

export function createSpin(canvas) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let frames, points, amounts = {}, angle = 0, face;
  const index = () => Math.round(angle / STEP) % COUNT;
  const draw = () => {
    const i = index(), away = Math.min(i, COUNT - i) * STEP;
    face = null;
    if (points[i]) {
      face = createFrame(canvas, frames[i], points[i], Math.min(1, (56 - away) / 16)); // yandan bakışa doğru etki yumuşakça söner
      face.set(amounts);
    } else {
      canvas.width = canvas.height = frames[i].width;
      ctx.drawImage(frames[i], 0, 0);
    }
  };
  return {
    async use(kind) {
      const root = `/spin/${kind}/`;
      const [next, spots] = await Promise.all([
        Promise.all(Array.from({ length: COUNT }, (_, i) => load(`${root}${String(i).padStart(2, '0')}.webp`))),
        fetch(`${root}points.json`).then((r) => r.json()),
      ]);
      [frames, points] = [next, spots];
    },
    set(next) { amounts = next; draw(); },
    anchors: (id) => face?.anchors(id) ?? [],
    get angle() { return angle; },
    set angle(a) { const old = index(); angle = ((a % 360) + 360) % 360; if (index() !== old) draw(); },
  };
}
