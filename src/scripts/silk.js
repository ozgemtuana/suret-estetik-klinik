// Hero sahnesi: dalgalanan ipek, portre ve portreyi kıran cam küreler tek bir Three.js yüzeyinde çizilir.
import { Vector3, WebGLRenderer, Camera, Scene, Mesh, PlaneGeometry, ShaderMaterial, Texture, Vector2, Vector4, LinearFilter } from 'three';

// x, y: sahneye oran (0-1) · r: yüksekliğe oran · front: portrenin önünde mi · depth: fareyle kayma payı
const BALLS = [
  { x: 0.93, y: 0.54, r: 0.2, front: 1, depth: 34 }, // ana küre: içinde ışık akar, kaydırınca parçalanır
  { x: 0.5, y: 0.17, r: 0.105, front: 1, depth: 52 },
  { x: 0.545, y: 0.83, r: 0.07, front: 0, depth: 14 },
  { x: 0.83, y: 0.9, r: 0.045, front: 0, depth: 10 },
  { x: 0.41, y: 0.27, r: 0.03, front: 1, depth: 64 },
];

// Işık havası: tene ve kumaşa çarpılan renk
const LIGHTS = { studio: [[1, 1, 1], [1, 1, 1]], day: [[1.06, 1.03, 0.96], [1.42, 1.22, 1.12]], night: [[0.62, 0.55, 0.76], [0.58, 0.46, 0.76]] };

// Ana kürenin cam parçaları: küre içindeki merkezleri (-1..1) ve dönme hızları
const SHARDS = [[0.05, 0.08, 0.5], [-0.62, 0.42, -1.1], [-0.12, 0.72, 0.9], [0.55, 0.6, -0.7], [0.78, 0.02, 1.3], [0.5, -0.55, -0.9], [-0.05, -0.62, 0.6], [-0.6, -0.5, 1.1], [-0.72, -0.05, -0.6]];

const fragmentShader = /* glsl */ `
#define S ${SHARDS.length}
#define N ${BALLS.length}
uniform vec2 uSize, uFrame, uMouse; uniform vec3 uSkin, uCloth; uniform float uTime, uBurst, uLens; uniform vec3 uShards[S]; uniform vec4 uFace, uBalls[N]; uniform sampler2D uMap;

float fold(vec2 p) {
  float t = uTime * 0.13;
  vec2 m = p - uMouse; p += m * 0.2 * exp(-5.0 * dot(m, m));               // imleç kumaşı hafifçe iter
  p = mat2(0.86, 0.5, -0.5, 0.86) * p;
  p.y += 0.22 * sin(p.x * 1.5 + t) + 0.09 * sin(p.x * 3.7 - t * 1.6);
  p.x += 0.16 * sin(p.y * 2.3 - t * 0.8);
  float a = p.y * 6.2 + 1.3 * sin(p.x * 1.9 + t * 1.2), c = p.y * 14.0 + 2.1 * sin(p.x * 2.6 - t) + a;
  return 0.6 * sin(a) + 0.2 * sin(c) + 0.06 * sin(p.y * 31.0 + 2.6 * sin(p.x * 3.1 + t * 1.4));
}
vec3 silk(vec2 p) {
  float e = 0.004, h = fold(p);
  vec3 n = normalize(vec3(h - fold(p + vec2(e, 0.0)), h - fold(p + vec2(0.0, e)), e * 5.0));
  vec3 l = normalize(vec3(-0.45 + uMouse.x * 0.2, 0.8, 0.7));
  float d = max(dot(n, l), 0.0), s = pow(max(dot(n, normalize(l + vec3(0.0, 0.0, 1.0))), 0.0), 14.0);
  vec3 c = mix(vec3(0.1, 0.07, 0.15), vec3(0.42, 0.34, 0.54), d);
  c = mix(c, vec3(0.8, 0.73, 0.89), s * 0.62);
  return c * uCloth * mix(0.62, 1.0, smoothstep(-0.8, 0.5, h));                      // kıvrım dipleri gölgede
}
vec2 bend(vec2 d, float size) { float r = dot(d, d); return -d * size * r * r * 0.62; }
vec3 shine(vec3 c, vec2 d) {
  float z = sqrt(1.0 - dot(d, d)), rim = pow(1.0 - z, 2.6), l = length(d); vec2 to = d / max(l, 1e-4);
  vec3 film = 0.5 + 0.5 * cos(6.283 * (vec3(0.02, 0.3, 0.56) + z * 1.15 + d.x * 0.2 + uTime * 0.02));
  c = c * 1.05 + 0.025 + mix(vec3(0.73, 0.64, 0.86), film, 0.42) * rim * 0.62;
  c += vec3(1.0, 0.97, 1.0) * smoothstep(0.1, 0.0, abs(l - 0.86)) * smoothstep(0.35, 0.95, dot(to, vec2(-0.6, 0.8))) * 0.5;   // stüdyo ışığı
  c += vec3(0.8, 0.72, 0.95) * smoothstep(0.07, 0.0, abs(l - 0.92)) * smoothstep(0.6, 1.0, dot(to, vec2(0.707, -0.707))) * 0.45;
  return c;
}
vec3 scene(vec2 q) {
  vec2 uv = q / uSize;
  vec3 c = silk(q / uSize.y);
  c *= mix(0.42, 1.0, smoothstep(0.0, 0.62, uv.x));                         // yazının arkası sakin kalır
  float beam = smoothstep(0.22, 0.0, abs(fract((uv.x * 0.9 + uv.y * 0.55) * 1.0 - 0.18) - 0.62)) * smoothstep(0.1, 1.0, uv.y);
  c += vec3(0.5, 0.42, 0.62) * beam * 0.22;                                 // pencereden gelen ışık
  for (int i = 0; i < N; i++) if (uBalls[i].w < 0.5) {                      // portrenin arkasındaki küreler
    vec2 d = (q - uBalls[i].xy) / uBalls[i].z; float r = dot(d, d);
    if (r < 1.0) c = mix(c, shine(silk((q + bend(d, uBalls[i].z)) / uSize.y) * 0.9, d), smoothstep(0.0, 2.5 / uBalls[i].z, 1.0 - r));
  }
  vec2 f = (q - uFace.xy) / uFace.zw;
  if (f.x > 0.0 && f.x < 1.0 && f.y > 0.0 && f.y < 1.0) {
    vec4 t = texture2D(uMap, f);
    float side = smoothstep(0.0, 0.1, f.x) * smoothstep(1.0, 0.9, f.x);
    vec3 skin = pow(t.rgb, vec3(1.08)) * vec3(1.0, 0.95, 1.03);
    float cool = clamp((t.b - max(t.r, t.g * 0.92)) * 2.4, 0.0, 1.0);
    skin = mix(skin, dot(t.rgb, vec3(0.3, 0.45, 0.45)) * vec3(1.12, 0.94, 1.3), cool);   // mavi kenar ışığını lilaya çevir
    skin *= mix(0.74, 1.12, clamp(beam + smoothstep(0.95, 0.25, f.x) * 0.55, 0.0, 1.0)) * mix(0.5, 1.0, smoothstep(0.0, 0.34, f.y));
    c = mix(c, skin * uSkin, t.a * side);
  }
  return c;
}
// Kürenin içinde süzülen ışık; imlece doğru toplanır.
vec3 glow(vec2 d) {
  vec2 m = clamp((uMouse * uSize.y - uBalls[0].xy) / uBalls[0].z, -1.0, 1.0) * 0.35, p = d - m;
  float a = sin(p.x * 3.1 + uTime * 0.5 + 1.6 * sin(p.y * 2.3 - uTime * 0.36)), b = sin(p.y * 3.7 - uTime * 0.42 + 1.4 * sin(p.x * 2.7 + uTime * 0.3));
  float core = exp(-3.2 * dot(p, p)), veil = pow(0.5 + 0.25 * (a + b), 3.0);
  return (vec3(0.73, 0.64, 0.85) * veil * 0.5 + vec3(0.95, 0.92, 0.97) * core * (0.24 + 0.05 * sin(uTime * 0.9))) * smoothstep(1.0, 0.3, length(d));
}
// Merceğin ölçü halkası ve üstünden geçen tarama çizgisi
vec3 reticle(vec2 d) {
  float l = length(d), a = atan(d.y, d.x) / 6.283 + uTime * 0.006;
  float ring = smoothstep(0.012, 0.0, abs(l - 0.74)) * 0.22 + step(0.9, fract(a * 48.0)) * smoothstep(0.02, 0.0, abs(l - 0.79)) * 0.5;
  float y = d.y - sin(uTime * 0.9) * 0.7, scan = smoothstep(0.014, 0.0, abs(y)) * 0.32 + smoothstep(0.3, 0.0, y) * step(0.0, y) * 0.07;
  return vec3(0.9, 0.84, 0.98) * (ring + scan * step(l, 0.74));
}
vec3 shatter(vec3 c, vec2 q) {
  vec2 d = (q - uBalls[0].xy) / uBalls[0].z; float fade = 1.0 - smoothstep(0.7, 1.0, uBurst);
  if (dot(d, d) > pow(1.1 + 4.0 * uBurst, 2.0)) return c;
  for (int i = 0; i < S; i++) {
    vec2 s = uShards[i].xy, away = s * vec2(0.45, 1.3) * uBurst * (1.4 + abs(uShards[i].z)) + vec2(0.75, 0.7) * uBurst; // yüzden uzağa, yukarı ve sağa
    float a = uShards[i].z * uBurst * 1.5, cs = cos(a), sn = sin(a);
    vec2 p = mat2(cs, -sn, sn, cs) * (d - s - away) + s;                      // parçanın küredeki asıl yeri
    float r = dot(p, p), own = distance(p, s), other = 9.0;
    if (r > 1.0) continue;
    for (int j = 0; j < S; j++) if (j != i) other = min(other, distance(p, uShards[j].xy));
    float edge = min((other - own) * 0.8, 1.0 - sqrt(r));
    if (edge < 0.0) continue;
    vec2 k = (bend(p, 1.0) + s * uBurst * 0.5) * uBalls[0].z;
    vec3 g = shine(scene(q + k) + glow(p) * (1.0 - 0.6 * uBurst), p);
    g += vec3(0.95, 0.9, 1.0) * smoothstep(0.045, 0.0, edge) * (0.25 + 0.5 * uBurst);   // kırık kenarında parlayan ışık
    c = mix(c, g, smoothstep(0.0, 0.012, edge) * fade);
  }
  return c;
}
void main() {
  vec2 q = gl_FragCoord.xy * uSize / uFrame;
  vec3 c = scene(q);
  bool whole = uBurst < 0.004;
  if (!whole) c = shatter(c, q);
  for (int i = 0; i < N; i++) if (uBalls[i].w > 0.5 && (whole || i > 0)) {
    vec2 d = (q - uBalls[i].xy) / uBalls[i].z; float r = dot(d, d);
    if (r < 1.0) {
      vec2 k = bend(d, uBalls[i].z);
      if (i == 0) k = mix(k, -d * uBalls[i].z * 0.32 * (1.0 - r * r * 0.7), uLens);   // mercek: ortada 1.5 kat büyütür, kenarda yüze karışır
      vec3 g = vec3(scene(q + k * 0.97).r, scene(q + k).g, scene(q + k * 1.03).b);   // camda hafif renk ayrışması
      if (i == 0) g = mix(g + glow(d), g + reticle(d), uLens);
      c = mix(c, mix(g, shine(g, d), i == 0 ? 1.0 - 0.5 * uLens : 1.0), smoothstep(0.0, 2.5 / uBalls[i].z, 1.0 - r));
    }
  }
  gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - 0.5) / 255.0, 1.0);
}`;

export async function createSilk(canvas, face) {
  const renderer = new WebGLRenderer({ canvas, antialias: false });
  const map = new Texture();
  map.minFilter = map.magFilter = LinearFilter;
  map.generateMipmaps = false;
  const u = { uSkin: { value: new Vector3(1, 1, 1) }, uCloth: { value: new Vector3(1, 1, 1) }, uSize: { value: new Vector2() }, uFrame: { value: new Vector2() }, uMouse: { value: new Vector2(1.3, 0.6) }, uTime: { value: 4 }, uBurst: { value: 0 }, uLens: { value: 0 }, uShards: { value: SHARDS.map((s) => new Vector3(...s)) }, uFace: { value: new Vector4() }, uBalls: { value: BALLS.map(() => new Vector4()) }, uMap: { value: map } };
  const scene = new Scene(), camera = new Camera();
  scene.add(new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: u, fragmentShader, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', depthTest: false })));

  const push = BALLS.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 })), mouse = { x: 1.3, y: 0.6 };
  let mood = LIGHTS.studio.map((c) => new Vector3(...c));
  let w = 1, h = 1, pointer = null, raf = 0, last = 0, burst = 0, aim = null;
  const lens = { x: BALLS[0].x, y: BALLS[0].y }; // ana kürenin yumuşatılmış yeri (sahneye oran)

  const resize = () => {
    ({ width: w, height: h } = canvas.getBoundingClientRect());
    // shortcut: en çok 1.5 piksel oranı; daha keskin istenirse zayıf ekran kartlarında kare hızı düşer
    renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
    renderer.setSize(w, h, false);
    renderer.getDrawingBufferSize(u.uFrame.value);
    u.uSize.value.set(w, h);
    const box = canvas.getBoundingClientRect(), f = face.getBoundingClientRect();
    u.uFace.value.set(f.left - box.left, box.bottom - f.bottom, f.width, f.height);
  };
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    u.uTime.value += dt;
    u.uSkin.value.lerp(mood[0], Math.min(1, dt * 2.4));
    u.uCloth.value.lerp(mood[1], Math.min(1, dt * 2.4));
    u.uBurst.value += (burst - u.uBurst.value) * Math.min(1, dt * 7);
    const to = aim ?? BALLS[0];
    lens.x += (to.x - lens.x) * Math.min(1, dt * 4.5);
    lens.y += (to.y - lens.y) * Math.min(1, dt * 4.5);
    u.uLens.value += ((aim ? 1 : 0) - u.uLens.value) * Math.min(1, dt * 5);
    const goal = pointer ?? { x: w / h * 0.75, y: 0.6 };
    mouse.x += (goal.x - mouse.x) * Math.min(1, dt * 3);
    mouse.y += (goal.y - mouse.y) * Math.min(1, dt * 3);
    u.uMouse.value.set(mouse.x, mouse.y);
    BALLS.forEach((b, i) => {
      const p = push[i], t = u.uTime.value, size = b.r * h * (i ? 1 : (1 + 0.025 * Math.sin(t * 0.8)) * (1 - 0.4 * u.uLens.value)); // ana küre nefes alır
      const free = i ? 1 : 1 - u.uLens.value, at = i ? b : lens; // mercek yüzdeyken kaymaz
      const x = at.x * w + (Math.sin(t * 0.32 + i * 2.1) * h * 0.014 - (mouse.x / (w / h) - 0.5) * b.depth) * free;
      const y = at.y * h + (Math.cos(t * 0.41 + i * 1.7) * h * 0.02 - (mouse.y - 0.5) * b.depth) * free;
      // İmleç yaklaşınca küre yumuşakça kaçar, sonra yerine döner.
      const dx = x + p.x - mouse.x * h, dy = y + p.y - mouse.y * h, near = pointer ? Math.max(0, 1 - Math.hypot(dx, dy) / (size * 1.7 + 40)) : 0, len = Math.hypot(dx, dy) || 1;
      p.vx += (dx / len * near * (i ? 520 : 0) - p.x * 9 - p.vx * 3.2) * dt;
      p.vy += (dy / len * near * (i ? 520 : 0) - p.y * 9 - p.vy * 3.2) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      u.uBalls.value[i].set(x + p.x, y + p.y, size, b.front);
    });
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  // Sayfadaki görsel ekran boyuyla ölçülür; doku için dosyanın kendisi yeniden açılır.
  const refresh = async () => { const img = new Image(); img.src = face.currentSrc; await img.decode(); map.image = img; map.needsUpdate = true; };
  face.addEventListener('load', refresh); // kadın / erkek değişince
  await refresh();
  new ResizeObserver(resize).observe(canvas);
  resize();
  return {
    play() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } },
    light(name) { mood = LIGHTS[name].map((c) => new Vector3(...c)); },
    aim(x, y) { aim = x === null ? null : { x: x / w, y: 1 - y / h }; }, // merceğin gideceği yer; null: kendi yeri
    burst(v) { burst = v; }, // 0: bütün küre, 1: dağılmış parçalar
    stop() { cancelAnimationFrame(raf); raf = 0; },
    point(x, y) { pointer = x === null ? null : { x: x / h, y: 1 - y / h }; },
  };
}
