// Ana kürenin kırılma noktaları: [x, y, dönüş], birim daire içinde. Hem 3D sahne hem sayfadaki küre aynı parçaları kullanır.
export const SHARDS = [[0.05, 0.08, 0.5], [-0.62, 0.42, -1.1], [-0.12, 0.72, 0.9], [0.55, 0.6, -0.7], [0.78, 0.02, 1.3], [0.5, -0.55, -0.9], [-0.05, -0.62, 0.6], [-0.6, -0.5, 1.1], [-0.72, -0.05, -0.6]];

// Her noktaya en yakın alan (Voronoi): daireyi, komşularla aradaki orta çizgilerden keser.
export const cells = () => SHARDS.map(([x, y], i) => {
  let poly = Array.from({ length: 48 }, (_, k) => [Math.cos((k / 24) * Math.PI), Math.sin((k / 24) * Math.PI)]);
  SHARDS.forEach(([a, b], j) => {
    if (j === i) return;
    const side = ([p, q]) => (p - (x + a) / 2) * (a - x) + (q - (y + b) / 2) * (b - y);
    poly = poly.flatMap((p, k) => {
      const q = poly[(k + 1) % poly.length], s = side(p), e = side(q);
      const cut = s * e < 0 ? [[p[0] + ((q[0] - p[0]) * s) / (s - e), p[1] + ((q[1] - p[1]) * s) / (s - e)]] : [];
      return s <= 0 ? [p, ...cut] : cut;
    });
  });
  return `polygon(${poly.map(([p, q]) => `${(50 + p * 50).toFixed(1)}% ${(50 - q * 50).toFixed(1)}%`).join()})`;
});
