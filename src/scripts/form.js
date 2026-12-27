// Metin alanlarını denetler, hataları yazar, ilk hatalı alana odaklanır.
function mark(el) {
  const ok = el.validity.valid && el.value.trim().length >= (Number(el.getAttribute('minlength')) || 1);
  document.getElementById(`${el.id}-err`).textContent = ok ? '' : el.dataset.err;
  el.setAttribute('aria-invalid', String(!ok));
  return ok;
}
// Uyarı çıkmış alan düzeltildiği anda uyarı kalkar; yazarken yeni uyarı çıkmaz.
document.addEventListener('input', ({ target }) => { if (target.matches('[data-err][aria-invalid=true]')) mark(target); });
export function check(form) {
  const bad = [...form.querySelectorAll('[data-err]')].filter((el) => !mark(el));
  bad[0]?.focus();
  return !bad.length;
}
