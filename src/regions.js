// 3D yüzdeki bölgeler. at/size: modelin kendi koordinatında ölçülmüş merkez ve yarıçap (x aynalanır: göz, çene ve yanak iki yanda da çalışır). ops: bölgede yapılan işlemler. look: seçilince kameranın baktığı açı (derece) ve uzaklık.
// Sahnedeki iki kişi. mid: yüzün orta hattı, side: yan yana dururken yeri. İki model aynı ölçüye getirildiği için bölgeler ortaktır.
export const people = {
  man: { file: '/3d/erkek.glb', bumps: '/3d/yuz-normal.webp', mid: -0.13, side: 1 },
  woman: { file: '/3d/kadin.glb', mid: -0.07, side: -1 },
};
export const regions = {
  forehead: { ops: ['botox'], at: [0, 2.72, 1.95], size: [1.15, 0.6, 0.95], look: [10, -8, 9.6] },
  eyes: { ops: ['eyelid', 'eyebag'], at: [0.56, 1.66, 1.95], size: [0.52, 0.4, 0.7], look: [16, 0, 8.4] },
  nose: { ops: ['nose'], at: [0, 1.25, 2.5], size: [0.4, 0.6, 0.75], look: [42, 0, 8.4] },
  cheeks: { ops: ['lift'], at: [0.98, 0.95, 1.65], size: [0.48, 0.52, 0.7], look: [34, 0, 9.2] },
  lips: { ops: ['filler', 'gum'], at: [0, 0.42, 2.25], size: [0.56, 0.27, 0.55], look: [18, 3, 8.2] },
  jaw: { ops: ['masseter'], at: [0.55, -0.25, 1.6], size: [0.95, 0.42, 1.05], look: [36, 4, 9.2] },
};
export const regionIds = Object.keys(regions);

// Yüzde denenen görünümler. Her satır bir kabartı: op: işlem, woman/man: yeri (x orta hattan uzaklık, iki yanda çalışır), size: yayılımı, dir: yönü (boşsa yüzeye dik), by: [şu anki, 1. görünüm, 2. görünüm] miktarı.
export const shapes = [
  { op: 'nose', woman: [0, 1.46, 2.42], man: [0, 1.5, 2.38], size: [0.15, 0.17, 0.4], dir: [0, 0.25, 0.97], by: [0.095, 0.01, -0.005] },
  { op: 'nose', woman: [0, 1.05, 2.62], man: [0, 1.0, 2.55], size: [0.3, 0.2, 0.4], dir: [0, 0.95, 0.3], by: [-0.045, 0, 0.065] },
  { op: 'nose', woman: [0.24, 0.98, 2.38], man: [0.3, 0.95, 2.3], size: [0.16, 0.2, 0.3], dir: [-1, 0, 0], by: [-0.03, 0.015, 0.03] },
  { op: 'eyelid', woman: [0.66, 1.79, 2.02], man: [0.66, 1.83, 1.98], size: [0.36, 0.13, 0.3], dir: [0, -0.6, 0.8], by: [0.105, 0.045, 0] },
  { op: 'eyelid', woman: [0.75, 2.02, 2.1], man: [0.75, 2.02, 2.0], size: [0.45, 0.2, 0.35], dir: [0, 1, 0], by: [-0.05, 0, 0.05] },
  { op: 'eyebag', woman: [0.55, 1.37, 2.0], man: [0.55, 1.42, 1.93], size: [0.3, 0.11, 0.25], dir: [0, 0, 0], by: [0.085, 0.03, 0] },
  { op: 'lift', woman: [0.82, 0.08, 1.6], man: [0.9, 0.0, 1.65], size: [0.36, 0.34, 0.5], dir: [0.6, -0.35, 0.6], by: [0.085, 0.03, -0.02] },
  { op: 'lift', woman: [1.0, 1.02, 1.85], man: [0.98, 1.02, 1.75], size: [0.42, 0.3, 0.45], dir: [0, 0, 0], by: [-0.03, 0.035, 0.08] },
  { op: 'filler', woman: [0, 0.52, 2.42], man: [0, 0.57, 2.32], size: [0.36, 0.09, 0.3], dir: [0, 0.12, 0.99], by: [-0.03, 0.035, 0.075] },
  { op: 'filler', woman: [0, 0.29, 2.38], man: [0, 0.38, 2.3], size: [0.32, 0.11, 0.3], dir: [0, -0.25, 0.97], by: [-0.03, 0.045, 0.095] },
  { op: 'masseter', woman: [1.25, 0.25, 1.0], man: [1.25, 0.2, 0.95], size: [0.4, 0.5, 0.6], dir: [1, -0.1, 0.1], by: [0.14, 0.045, -0.04] },
];
export const lines = [1, 0.4, 0]; // botoks: alın çizgilerinin belirginliği
export const shown = [...new Set(shapes.map((s) => s.op)), 'botox']; // yüzde gösterilebilen işlemler
