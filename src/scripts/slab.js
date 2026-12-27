// Cam levhalar fareye doğru hafifçe eğilir. Form içerenler ve kaydırınca duranlar sabit kalır.
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches)
  document.querySelectorAll('.slab').forEach((el) => {
    if (el.querySelector('input, select, textarea')) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(), k = Math.min(5, 1800 / r.width);
      el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * k}deg`);
      el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * k}deg`);
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
  });
