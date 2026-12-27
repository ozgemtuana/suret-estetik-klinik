// Ekranın altında kalan büyük başlıklar, sırası gelince satır satır belirir.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

export async function lines() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  await document.fonts.ready;
  document.querySelectorAll('[data-lines]').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
      onSplit: (s) => gsap.from(s.lines, { yPercent: 115, duration: 1.1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }),
    });
  });
}
