// Metin alanlarını denetler, hataları yazar, ilk hatalı alana odaklanır.
export function check(form) {
  const bad = [...form.querySelectorAll('[data-err]')].filter((el) => {
    const value = el.value.trim();
    const ok = el.validity.valid && value.length >= (Number(el.getAttribute('minlength')) || 1);
    document.getElementById(`${el.id}-err`).textContent = ok ? '' : el.dataset.err;
    el.setAttribute('aria-invalid', String(!ok));
    return !ok;
  });
  bad[0]?.focus();
  return !bad.length;
}
