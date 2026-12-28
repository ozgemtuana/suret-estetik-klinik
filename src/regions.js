// 3D yüzdeki bölgeler. at/size: modelin kendi koordinatında ölçülmüş merkez ve yarıçap (x aynalanır: göz, çene ve yanak iki yanda da çalışır). ops: bölgede yapılan işlemler. look: seçilince kameranın baktığı açı (derece) ve uzaklık.
export const MIDLINE = -0.13; // taranan yüzün orta hattı
export const regions = {
  forehead: { ops: ['botox'], at: [0, 2.72, 1.95], size: [1.15, 0.6, 0.95], look: [10, -8, 9.6] },
  eyes: { ops: ['eyelid', 'eyebag'], at: [0.56, 1.66, 1.95], size: [0.52, 0.4, 0.7], look: [16, 0, 8.4] },
  nose: { ops: ['nose'], at: [0, 1.25, 2.5], size: [0.4, 0.6, 0.75], look: [42, 0, 8.4] },
  cheeks: { ops: ['lift'], at: [0.98, 0.95, 1.65], size: [0.48, 0.52, 0.7], look: [34, 0, 9.2] },
  lips: { ops: ['filler', 'gum'], at: [0, 0.42, 2.25], size: [0.56, 0.27, 0.55], look: [18, 3, 8.2] },
  jaw: { ops: ['masseter'], at: [0.55, -0.25, 1.6], size: [0.95, 0.42, 1.05], look: [36, 4, 9.2] },
};
export const regionIds = Object.keys(regions);
