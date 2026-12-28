// Formu sunucuya yollar. Sonuç: ok (iletildi), closed (e-posta bağlantısı açılmamış), fail (gönderilemedi).
export async function send(data) {
  try {
    const r = await fetch('/api/mesaj/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(15000) });
    if (r.ok) return (await r.json()).ok ? 'ok' : 'fail';
    return r.status === 503 || r.status === 404 ? 'closed' : 'fail';
  } catch { return 'fail'; }
}
// Gönderirken düğmeyi kilitler, sonucu forma yazar ve döndürür.
export async function submit(form, data) {
  const btn = form.querySelector('button:not([type=button])'), note = form.querySelector('.sent'), label = btn.textContent;
  btn.disabled = true; btn.textContent = form.dataset.busy; note.textContent = '';
  const state = await send({ ...data, web: form.elements.web.value });
  btn.disabled = false; btn.textContent = label;
  note.classList.toggle('bad', state === 'fail');
  note.textContent = form.dataset[state];
  return state;
}
