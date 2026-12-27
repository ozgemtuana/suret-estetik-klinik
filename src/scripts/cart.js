// Sepet: yalnızca bu tarayıcıda durur ({ ürün: adet }). Sayfadaki bütün sepet satırlarını ve sayaçları eşitler.
const KEY = 'sepet', MAX = 9;
const page = JSON.parse(document.getElementById('cart-data').textContent); // { lang, prices }
const money = new Intl.NumberFormat(page.lang, { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 });
let memory = {};
export const read = () => {
  let raw = memory;
  try { raw = JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { /* bozuk kayıt ya da kapalı depolama: bellekteki sepet */ }
  return Object.fromEntries(Object.entries(raw).filter(([id, n]) => Object.hasOwn(page.prices, id) && Number.isInteger(n) && n > 0).map(([id, n]) => [id, Math.min(MAX, n)]));
};
const all = (s, f) => document.querySelectorAll(s).forEach(f);
export const sync = () => {
  const cart = read(), count = Object.values(cart).reduce((a, b) => a + b, 0);
  all('[data-line]', (li) => { const n = cart[li.dataset.line] ?? 0; li.hidden = !n; li.querySelector('output').textContent = n; li.querySelector('.sub').textContent = money.format(n * page.prices[li.dataset.line]); li.querySelector('[data-step="1"]').disabled = n >= MAX; });
  all('[data-cart-total]', (el) => { el.textContent = money.format(Object.entries(cart).reduce((s, [id, n]) => s + n * page.prices[id], 0)); });
  all('[data-cart-count]', (el) => { el.textContent = count; el.hidden = !count; });
  all('[data-cart-full]', (el) => { el.hidden = !count; });
  all('[data-cart-empty]', (el) => { el.hidden = !!count; });
};
export const put = (id, n) => {
  const cart = read();
  if (n > 0) cart[id] = Math.min(MAX, n); else delete cart[id];
  memory = cart;
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* sepet bu sayfada kalır */ }
  sync();
};
export const clear = () => { memory = {}; try { localStorage.removeItem(KEY); } catch { /* yok */ } sync(); };

const drawer = document.getElementById('cart');
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]'), step = e.target.closest('[data-step]');
  if (add) { put(add.dataset.add, (read()[add.dataset.add] ?? 0) + 1); drawer?.showModal(); }
  if (step) {
    const line = step.closest('[data-line]'), id = line.dataset.line, n = step.dataset.step === '0' ? 0 : read()[id] + Number(step.dataset.step);
    const home = line.closest('[data-cart-box]');
    put(id, n);
    if (!n) home.focus(); // satır kaybolunca odak sepette kalır
  }
  if (e.target.closest('[data-open-cart]') && drawer) { e.preventDefault(); drawer.showModal(); }
  if (e.target === drawer || e.target.closest('[data-close-cart]')) drawer.close();
});
addEventListener('storage', sync);
addEventListener('pageshow', sync);
sync();
