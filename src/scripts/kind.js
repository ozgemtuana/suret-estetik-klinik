// Kadın / erkek seçimi: renk temasını ve yüz görsellerini değiştirir (data-fixed olanlar sabit kalır), sayfalar arasında hatırlanır.
export const kind = () => document.documentElement.dataset.kind;
const swap = () => document.querySelectorAll('img[src*="/img/"]:not([data-fixed])').forEach((img) => {
  const next = img.getAttribute('src').replace(/\/img\/(wo)?man\//, `/img/${kind()}/`);
  if (next === img.getAttribute('src')) return;
  if (img.srcset) img.srcset = img.srcset.replace(/\/img\/(wo)?man\//g, `/img/${kind()}/`);
  img.src = next;
});
export function setKind(next) {
  document.documentElement.dataset.kind = next;
  try { localStorage.setItem('kind', next); } catch { /* depolama kapalıysa seçim bu sayfada kalır */ }
  swap();
}
swap();
