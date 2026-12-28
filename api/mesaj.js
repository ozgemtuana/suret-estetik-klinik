// Formları e-postaya çeviren küçük sunucu işlevi. Alıcı adresi kodda değil, Vercel ayarındaki MAIL_TO değerindedir.
// MAIL_TO yoksa ya da hizmet onaylanmadıysa 503 döner ve site onay ekranında bilgilerin gönderilmediğini açıkça yazar; hiçbir şey gönderilmiş gibi gösterilmez.
// shortcut: istek sayısı sınırı yok; istenmeyen ileti gelirse Vercel Firewall'da hız sınırı açılmalı.
const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');

export function read(body) {
  const b = body && typeof body === 'object' ? body : {};
  const d = { type: b.type === 'booking' ? 'booking' : 'contact', name: text(b.name, 80).replace(/\s+/g, ' '), email: text(b.email, 120), phone: text(b.phone, 24), message: text(b.message, 2000), doctor: text(b.doctor, 80), ops: text(b.ops, 300), when: text(b.when, 80) };
  const ok = d.name.length > 1 && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(d.email)
    && (d.type === 'contact' ? d.message.length >= 10 : /^[+()\d\s-]{10,24}$/.test(d.phone) && d.ops && d.when);
  return ok ? d : null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  if (!String(req.headers['content-type']).startsWith('application/json')) return res.status(415).json({ ok: false });
  let body;
  try { body = req.body; } catch { return res.status(400).json({ ok: false }); }
  if (body?.web) return res.status(200).json({ ok: true }); // gizli alan doluysa robottur
  const d = read(body);
  if (!d) return res.status(400).json({ ok: false });
  const to = process.env.MAIL_TO;
  if (!to) return res.status(503).json({ ok: false });
  const site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  const booking = d.type === 'booking';
  const mail = { _subject: `Suret: ${booking ? 'randevu talebi' : 'yeni mesaj'}, ${d.name}`, _template: 'table', _captcha: 'false', email: d.email, 'Ad soyad': d.name,
    ...(booking && { Telefon: d.phone, Hekim: d.doctor || 'Fark etmez', İşlem: d.ops, 'Tercih edilen tarih': d.when }), [booking ? 'Ek açıklama' : 'Mesaj']: d.message || '-' };
  try {
    const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: site, Referer: `${site}/` }, body: JSON.stringify(mail), signal: AbortSignal.timeout(9000) });
    const out = await r.json().catch(() => ({}));
    if (r.ok && String(out.success) === 'true') return res.status(200).json({ ok: true });
    console.error('mail', r.status, out.message);
    return res.status(/activat/i.test(out.message ?? '') ? 503 : 502).json({ ok: false });
  } catch (e) {
    console.error('mail', e.name);
    return res.status(502).json({ ok: false });
  }
}
