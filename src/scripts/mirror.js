import { kind, setKind } from './kind.js';

const VIEWS = { nose: -0.85, eyelid: -0.25, masseter: 0, gum: 0, eyebag: -0.25, botox: -0.2, filler: -0.45, lift: -0.55 };
const REST = 0;
export function init(root) {
  const $ = (s) => root.querySelector(s);
  const { text, prices, lang, booking } = JSON.parse(root.dataset.props);
  const bustCanvas = $('.bust'), photoCanvas = $('.photo'), oval = $('.oval'), marks = $('.marks'), status = $('.status');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ids = Object.keys(prices);
  const levels = {};
  let bust, photo, active = 'nose', booting, loading3d;
  const view = () => photo || bust;
  const amounts = () => Object.fromEntries(ids.map((id) => [id, (levels[id] || 0) / 2]));

  const drawMarks = () => {
    if (!view()) return;
    marks.replaceChildren(...ids.filter((id) => id !== 'gum' || active === 'gum').flatMap((id) => view().anchors(id).filter((a) => !a.hidden).map((a, n) => {
      const el = document.createElement('i');
      el.className = id === active ? 'ring' : 'dot';
      if (id === active && !n) el.dataset.label = $(`[data-area="${id}"] span`).textContent;
      el.style.cssText = `left:${a.x}%;top:${a.y}%;` + (id === active ? `width:${a.rx * 2}%;height:${a.ry * 2}%` : '');
      return el;
    })));
  };

  // Tarama: eski hal üstte kalır, ışık çizgisi geçtikçe yeni hal açılır.
  const was = $('.was'), beam = $('.beam');
  const sweep = { duration: 1100, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' };
  const scan = () => calm || beam.animate([{ top: '0%', opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { top: '100%', opacity: 0 }], sweep);
  const reveal = async (change) => {
    if (calm || !photo) return change();
    was.width = photoCanvas.width;
    was.height = photoCanvas.height;
    was.getContext('2d').drawImage(photoCanvas, 0, 0);
    was.getAnimations().forEach((a) => a.cancel());
    was.style.opacity = 1;
    try { await change(); } finally { was.style.opacity = ''; }
    was.animate([{ opacity: 1, clipPath: 'inset(0)' }, { opacity: 1, clipPath: 'inset(100% 0 0)' }], sweep);
    scan();
  };

  let raf;
  const turnTo = (to, ms = 700) => {
    if (!bust || photo) return;
    cancelAnimationFrame(raf);
    const from = bust.angle, start = performance.now();
    const step = (now) => {
      const k = calm ? 1 : Math.min(1, (now - start) / ms);
      bust.angle = from + (to - from) * (1 - (1 - k) ** 4);
      $('.turn').value = bust.angle;
      drawMarks();
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  // Motorlar sayfa açılışını bekletmesin diye sonradan yüklenir; o ana kadar durağan görsel görünür.
  const load3d = () => (loading3d ??= import('./bust.js').then(async ({ createBust }) => {
    bust = await createBust(bustCanvas, kind());
    new ResizeObserver(() => { if (!photo) { bust.resize(); drawMarks(); } }).observe(bustCanvas);
  }));
  // portrait: hazır portre, three: 3D model, own: ziyaretçinin fotoğrafı
  const show = async (next) => {
    if (next === 'portrait') photo = await (await import('./photo.js')).createPortrait(photoCanvas, kind());
    if (next === 'three') {
      await load3d();
      await bust.use(kind());
      photo = null;
    }
    root.dataset.mode = next;
    $('.upload span').textContent = next === 'own' ? text.another : text.upload;
    $('.turnbox').hidden = next !== 'three';
    const back = $('.back');
    
    back.textContent = next === 'portrait' ? text.three : text.back;
    if (next === 'three') { bust.resize(); bust.angle = active ? VIEWS[active] : REST; $('.turn').value = bust.angle; }
    root.classList.add('live');
    update();
    if (active) thumbs(active);
  };
  const boot = () => (booting ??= show('portrait').then(scan).catch((e) => { console.error(e); root.classList.add('flat'); }));

  const thumbs = (id) => {
    if (id === 'gum' || !view()) return;
    root.querySelectorAll(`[data-panel="${id}"] .pic`).forEach((pic, i) => {
      const c = view().thumb(id, i / 2);
      c.setAttribute('aria-hidden', 'true');
      pic.replaceChildren(c);
    });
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
    if (from && photo && !calm) marks.querySelector('.ring')?.animate([from, {}], { duration: 650, easing: 'cubic-bezier(0.3, 0, 0.1, 1)' });
    if (!active) return turnTo(REST);
    thumbs(active);
    turnTo(VIEWS[active]);
  };

  const update = () => {
    const chosen = ids.filter((id) => levels[id]);
    view()?.set(amounts());
    drawMarks();
    for (const id of ids) {
      const picked = $(`[data-panel="${id}"] input:checked`);
      $(`[data-area="${id}"] .picked`).textContent = levels[id] ? picked.dataset.label : '';
    }
    $('.bar').hidden = !chosen.length;
    if (!chosen.length) return;
    const f = new Intl.NumberFormat(lang, { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 });
    const [a, b] = [0, 1].map((i) => f.format(chosen.reduce((s, id) => s + prices[id][i], 0)));
    $('.count').textContent = `${chosen.length} ${chosen.length > 1 ? text.many : text.one}`;
    $('.sum').textContent = `${a} - ${b}`;
    $('.go').href = `${booking}?islem=${chosen.join(',')}`;
  };

  root.addEventListener('click', (e) => {
    const area = e.target.closest('[data-area]')?.dataset.area;
    if (area) open(area, true);
  });
  root.addEventListener('change', (e) => {
    if (!e.target.dataset.look) return;
    levels[e.target.dataset.look] = Number(e.target.value);
    boot().then(() => reveal(update));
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
      await reveal(() => { setKind(k.value); booting = null; return boot(); });
    });
  });

  $('.turn').addEventListener('input', (e) => { cancelAnimationFrame(raf); if (bust) { bust.angle = Number(e.target.value); drawMarks(); } });

  // İlk hali göster
  const hold = $('.hold');
  const before = (on) => { view()?.set(on ? {} : amounts()); marks.hidden = on; };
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
  oval.addEventListener('pointerdown', (e) => { cancelAnimationFrame(raf); drag = { x: e.clientX, angle: bust?.angle ?? 0, moved: false }; oval.setPointerCapture(e.pointerId); });
  oval.addEventListener('pointercancel', () => { drag = null; });
  oval.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6) drag.moved = true;
    if (drag.moved && bust && !photo) { bust.angle = drag.angle + dx * 0.008; $('.turn').value = bust.angle; drawMarks(); }
  });
  oval.addEventListener('pointerup', async (e) => {
    const tap = drag && !drag.moved;
    drag = null;
    if (!tap) return;
    await boot();
    if (!view()) return;
    const r = oval.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
    const [near] = ids.filter((id) => id !== 'gum').flatMap((id) => view().anchors(id).filter((a) => !a.hidden).map((a) => ({ id, d: Math.hypot((a.x - x) * 0.8, a.y - y) }))).sort((a, b) => a.d - b.d);
    if (near?.d < 14) { await open(near.id); $(`[data-area="${near.id}"]`).scrollIntoView({ block: 'nearest' }); }
  });

  // Fotoğraf
  const file = $('input[type=file]');
  file.addEventListener('change', async () => {
    if (!file.files[0]) return;
    status.textContent = text.loading;
    try {
      const { createPhoto } = await import('./photo.js');
      const next = await createPhoto(photoCanvas, file.files[0]);
      status.textContent = next ? '' : text.noface;
      if (next) { photo = next; booting = Promise.resolve(); await show('own'); if (!active) open('nose'); oval.scrollIntoView({ block: 'nearest' }); }
    } catch (err) {
      console.error(err);
      status.textContent = text.error;
    }
    file.value = '';
  });
  $('.back').addEventListener('click', () => show(root.dataset.mode === 'portrait' ? 'three' : 'portrait'));

  // Bağlantıyla gelen bölge: /?bolge=nose
  const asked = new URLSearchParams(location.search).get('bolge');
  if (ids.includes(asked)) open(asked);
  else {
    const wake = () => { boot(); for (const ev of ['pointermove', 'touchstart', 'scroll', 'keydown']) removeEventListener(ev, wake); };
    for (const ev of ['pointermove', 'touchstart', 'scroll', 'keydown']) addEventListener(ev, wake, { passive: true });
    if (matchMedia('(min-width: 1024px)').matches) setTimeout(wake, 600);
  }
}
