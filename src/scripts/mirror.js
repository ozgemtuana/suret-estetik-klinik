import { kind, setKind } from './kind.js';

// 3D görünümde her bölgeyi en iyi gösteren açı
const VIEWS = { nose: 28, eyelid: 20, masseter: -28, gum: 0, eyebag: 16, botox: 12, filler: 28, lift: 32 };
const REST = 24;
const SPINS = ['woman', 'man']; // 360 derece kareleri olanlar
export function init(root) {
  const $ = (s) => root.querySelector(s);
  const { text, lang, booking, plan } = JSON.parse(root.dataset.props);
  const turnCanvas = $('.turned'), photoCanvas = $('.photo'), oval = $('.oval'), marks = $('.marks'), status = $('.status');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ids = plan.map((x) => x.id);
  const levels = {};
  let turn, photo, active = 'nose', booting;
  const in3d = () => root.dataset.mode === 'three';
  const anchors = (id) => (in3d() ? turn : photo).anchors(id);
  const paint = (v) => { photo?.set(v); if (in3d()) turn.set(v); };
  const amounts = () => Object.fromEntries(ids.map((id) => [id, (levels[id] || 0) / 2]));

  const drawMarks = () => {
    if (!photo) return;
    const lit = marks.classList.contains('invite') ? null : active; // davet sırasında yalnız noktalar durur
    marks.replaceChildren(...ids.filter((id) => id !== 'gum' || active === 'gum').flatMap((id) => anchors(id).map((a, n) => {
      const el = document.createElement('i');
      el.className = id === lit ? 'ring' : 'dot';
      if (id === lit && !n) el.dataset.label = $(`[data-area="${id}"] span`).textContent;
      el.style.cssText = `left:${a.x}%;top:${a.y}%;` + (id === lit ? `width:${a.rx * 2}%;height:${a.ry * 2}%` : '');
      return el;
    })));
  };

  // Tarama: eski hal üstte kalır, ışık çizgisi geçtikçe yeni hal açılır.
  const was = $('.was'), beam = $('.beam');
  const sweep = { duration: 1100, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' };
  const scan = () => calm || beam.animate([{ top: '0%', opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { top: '100%', opacity: 0 }], sweep);
  const reveal = async (change) => {
    if (calm || !photo) return change();
    const now = in3d() ? turnCanvas : photoCanvas;
    was.width = now.width;
    was.height = now.height;
    was.getContext('2d').drawImage(now, 0, 0);
    was.getAnimations().forEach((a) => a.cancel());
    was.style.opacity = 1;
    try { await change(); } finally { was.style.opacity = ''; }
    was.animate([{ opacity: 1, clipPath: 'inset(0)' }, { opacity: 1, clipPath: 'inset(100% 0 0)' }], sweep);
    scan();
  };

  let raf;
  const turnTo = (to, ms = 700) => {
    if (!in3d()) return;
    cancelAnimationFrame(raf);
    let from = turn.angle;
    if (Math.abs(to - from) <= 360 && Math.abs(to - from) > 180) from -= 360 * Math.sign(from - to); // kısa yoldan dön
    const start = performance.now();
    const step = (now) => {
      const k = calm ? 1 : Math.min(1, (now - start) / ms);
      turn.angle = from + (to - from) * (1 - (1 - k) ** 4);
      $('.turn').value = turn.angle > 180 ? 360 - turn.angle : -turn.angle;
      drawMarks();
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  // Motorlar sayfa açılışını bekletmesin diye sonradan yüklenir; o ana kadar durağan görsel görünür.
  const load3d = async () => {
    status.textContent = text.spinning;
    try {
      turn ??= (await import('./spin.js')).createSpin(turnCanvas);
      await turn.use(kind());
      turn.angle = 0;
    } finally { status.textContent = ''; }
  };
  // portrait: hazır portre, three: aynı kişinin 360 derece kareleri, own: ziyaretçinin fotoğrafı
  const show = async (next) => {
    if (next !== 'own') photo = await (await import('./photo.js')).createPortrait(photoCanvas, kind());
    if (next === 'three') await load3d();
    root.dataset.mode = next;
    $('.upload span').textContent = next === 'own' ? text.another : text.upload;
    $('.turnbox').hidden = next !== 'three';
    $('.back').textContent = next === 'portrait' ? text.three : text.back;
    $('.back').hidden = next === 'portrait' && !SPINS.includes(kind());
    root.classList.add('live');
    update();
    if (active) thumbs(active);
    if (next === 'three') turnTo((active ? VIEWS[active] : REST) + 360, 3200);
  };
  const boot = (mode = 'portrait') => (booting ??= show(mode).then(scan).catch((e) => { console.error(e); root.classList.add('flat'); }));

  // Küçük resimler tek tek hazırlanır, sayfa arada nefes alır.
  let batch = 0;
  const thumbs = async (id) => {
    if (id === 'gum' || !photo) return;
    const mine = ++batch;
    for (const [i, pic] of [...root.querySelectorAll(`[data-panel="${id}"] .pic`)].entries()) {
      await new Promise((go) => setTimeout(go, 30));
      if (mine !== batch) return;
      const c = photo.thumb(id, i / 2);
      c.setAttribute('aria-hidden', 'true');
      pic.replaceChildren(c);
    }
  };

  const open = async (id, toggle) => {
    active = toggle && active === id ? null : id;
    root.querySelectorAll('[data-area]').forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.area === active)));
    root.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== active; });
    await boot();
    const old = marks.querySelector('.ring')?.style;
    const from = old && { left: old.left, top: old.top, width: old.width, height: old.height };
    drawMarks();
    // Çerçeve önceki bölgeden yenisine kayar.
    if (from && !in3d() && !calm) marks.querySelector('.ring')?.animate([from, {}], { duration: 650, easing: 'cubic-bezier(0.3, 0, 0.1, 1)' });
    if (!active) return turnTo(REST);
    thumbs(active);
    turnTo(VIEWS[active]);
  };

  // Plan kartı aynanın altında durur; görünürken alttaki çubuk gizlenir.
  const card = document.getElementById('plan'), list = card.querySelector('ul');
  let planSeen = false;
  const el = (tag, textContent, ...kids) => { const n = Object.assign(document.createElement(tag), { textContent }); n.append(...kids); return n; };
  const bar = () => { $('.bar').hidden = planSeen || !ids.some((id) => levels[id]); };
  new IntersectionObserver(([e]) => { planSeen = e.isIntersecting; bar(); }, { threshold: 0.35 }).observe(card);

  const update = () => {
    const chosen = ids.filter((id) => levels[id]);
    paint(amounts());
    drawMarks();
    for (const id of ids) {
      const picked = $(`[data-panel="${id}"] input:checked`);
      $(`[data-area="${id}"] .picked`).textContent = levels[id] ? picked.dataset.label : '';
    }
    card.hidden = !chosen.length;
    bar();
    if (!chosen.length) return;
    $('.count').textContent = `${chosen.length} ${chosen.length > 1 ? text.many : text.one}`;
    $('.go').href = card.querySelector('.take').href = `${booking}?islem=${chosen.join(',')}`;
    list.replaceChildren(...plan.filter((x) => levels[x.id]).map((x) => el('li', '',
      el('h3', x.name, el('small', $(`[data-panel="${x.id}"] input:checked`).dataset.label)),
      el('dl', '', ...[[list.dataset.duration, x.duration], [list.dataset.recovery, x.recovery]].map(([k, v]) => el('div', '', el('dt', k), el('dd', v)))))));
  };

  // Bölgeyi açar; henüz bir görünüm seçilmediyse ilkini hemen dener.
  const attempt = async (id) => {
    await open(id);
    const look = $(`[data-panel="${id}"] input[value="1"]`);
    if (levels[id] || !look) return;
    look.checked = true;
    look.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // "Deneyin" balonu bölgeler arasında gezer; ilk dokunuşta kalkar.
  const coach = $('.coach'), stops = ['filler', 'eyelid', 'nose', 'botox', 'masseter'];
  let stop = -1, hop;
  const next = () => {
    if (stop >= 0 && ($('.still').getAttribute('aria-pressed') === 'true' || coach.matches(':hover, :focus-visible'))) return;
    const id = stops[stop = (stop + 1) % stops.length], [a] = anchors(id).sort((p, q) => q.x - p.x);
    coach.dataset.id = id;
    coach.style.cssText = `--cx:${a.x}%;--cy:${a.y}%`;
    coach.lastElementChild.textContent = $(`[data-area="${id}"] span`).textContent;
  };
  const invite = () => {
    if (hop === null || !photo) return;
    marks.classList.add('invite');
    drawMarks();
    next();
    coach.hidden = false;
    if (!calm) hop = setInterval(next, 2800);
  };
  const dismiss = () => { if (hop === null) return; clearInterval(hop); hop = null; coach.hidden = true; marks.classList.remove('invite'); drawMarks(); };
  coach.addEventListener('pointerdown', (e) => e.stopPropagation());
  coach.addEventListener('click', () => attempt(coach.dataset.id));
  root.addEventListener('click', (e) => { if (!e.target.closest('.still')) dismiss(); }, { capture: true });
  root.addEventListener('change', dismiss, { capture: true });

  root.addEventListener('click', (e) => {
    const area = e.target.closest('[data-area]')?.dataset.area;
    if (area) open(area, true);
  });
  root.addEventListener('change', (e) => {
    if (!e.target.dataset.look) return;
    const id = e.target.dataset.look;
    levels[id] = Number(e.target.value);
    // Başın arkası görünürken seçilirse yüz, değişen bölgeyi gösterecek şekilde döner.
    boot().then(() => { if (in3d() && !turn.faceSeen) { update(); turnTo(VIEWS[id], 1100); } else reveal(update); });
  });
  $('.reset').addEventListener('click', () => {
    ids.forEach((id) => { levels[id] = 0; $(`[data-panel="${id}"] input`).checked = true; });
    reveal(update);
    if (active) thumbs(active);
  });

  // Kadın / erkek
  const kinds = root.querySelectorAll('[name=kind]');
  kinds.forEach((k) => {
    k.checked = k.value === kind();
    k.addEventListener('change', async () => {
      await reveal(() => { setKind(k.value); booting = null; return boot(in3d() && SPINS.includes(k.value) ? 'three' : 'portrait'); });
    });
  });

  $('.turn').addEventListener('input', (e) => { cancelAnimationFrame(raf); if (in3d()) { turn.angle = -Number(e.target.value); drawMarks(); } });

  // İlk hali göster
  const hold = $('.hold');
  const before = (on) => { paint(on ? {} : amounts()); marks.hidden = on; };
  hold.addEventListener('pointerdown', () => before(true));
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel', 'blur', 'keyup']) hold.addEventListener(ev, () => before(false));
  hold.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') before(true); });
  hold.addEventListener('contextmenu', (e) => e.preventDefault());

  // Aynada sürükle: çevir. Dokun: en yakın bölgeyi aç.
  // Yüz ve halkalar fareyi derinlikli izler.
  if (!calm && matchMedia('(hover: hover)').matches) root.addEventListener('pointermove', (e) => {
    root.style.setProperty('--px', (e.clientX / innerWidth) * 2 - 1);
    root.style.setProperty('--py', (e.clientY / innerHeight) * 2 - 1);
  }, { passive: true });
  $('.still').addEventListener('click', (e) => { const b = e.currentTarget; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); });

  let drag = null;
  oval.addEventListener('pointerdown', (e) => { cancelAnimationFrame(raf); drag = { x: e.clientX, angle: turn?.angle ?? 0, moved: false }; oval.setPointerCapture(e.pointerId); });
  oval.addEventListener('pointercancel', () => { drag = null; });
  oval.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6) drag.moved = true;
    if (drag.moved && in3d()) { turn.angle = drag.angle - dx * 0.45; $('.turn').value = turn.angle > 180 ? 360 - turn.angle : -turn.angle; drawMarks(); }
  });
  oval.addEventListener('pointerup', async (e) => {
    const tap = drag && !drag.moved;
    drag = null;
    if (!tap) return;
    await boot();
    if (!photo) return;
    const r = oval.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
    const [near] = ids.filter((id) => id !== 'gum').flatMap((id) => anchors(id).map((a) => ({ id, d: Math.hypot((a.x - x) * 0.8, a.y - y) }))).sort((a, b) => a.d - b.d);
    if (near?.d < 14) { await attempt(near.id); $(`[data-area="${near.id}"]`).scrollIntoView({ block: 'nearest' }); }
  });

  // Fotoğraf
  const file = $('input[type=file]');
  file.addEventListener('change', async () => {
    if (!file.files[0]) return;
    status.textContent = text.loading;
    try {
      const { createPhoto } = await import('./photo.js');
      await booting; // açılmakta olan portre, fotoğrafın üstüne yazmasın
      const next = await createPhoto(photoCanvas, file.files[0]);
      status.textContent = next ? '' : text.noface;
      if (next) { photo = next; booting = Promise.resolve(); await show('own'); if (!active) open('nose'); oval.scrollIntoView({ block: 'nearest' }); }
    } catch (err) {
      console.error(err);
      status.textContent = text.error;
    }
    file.value = '';
  });
  $('.back').addEventListener('click', () => {
    show(root.dataset.mode === 'portrait' ? 'three' : 'portrait').catch((e) => { console.error(e); show('portrait'); });
  });

  // Bağlantıyla gelen bölge: /?bolge=nose
  const asked = new URLSearchParams(location.search).get('bolge');
  if (ids.includes(asked)) open(asked);
  else {
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); boot().then(invite); } }, { rootMargin: '-15% 0px' }).observe(root);
  }
}
