// 3D anlatım: GSAP ScrollTrigger bölümü ekrana sabitler, kaydırma başın açısını sürer.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createSpin } from './spin.js';

// Duraklar arasında tek yönde, arkadan dolaşan tam tur (derece)
const STOPS = [['eyelid', 14], ['nose', 44], ['masseter', 330], ['filler', 376]];

export async function start(root) {
  gsap.registerPlugin(ScrollTrigger);
  const spin = createSpin(root.querySelector('.turn canvas'));
  await spin.use('man');
  spin.set({});
  root.classList.add('on');

  const mark = root.querySelector('.mark'), done = root.querySelector('.done'), items = [...root.querySelectorAll('[data-stop]')];
  const pose = { angle: -30, stop: 0, rest: 0 };
  let shown;
  const draw = () => {
    spin.angle = pose.angle;
    const now = Math.round(pose.stop), [id] = STOPS[now], spot = pose.rest > 0.5 && spin.anchors(id)[0];
    if (now !== shown) { items.forEach((li, i) => li.classList.toggle('now', i === now)); shown = now; }
    mark.classList.toggle('show', !!spot);
    if (spot) { mark.style.left = `${7 + spot.x * 0.86}%`; mark.style.top = `${7 + spot.y * 0.86}%`; }
  };
  const line = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: draw });
  STOPS.forEach(([, angle], i) => {
    const far = i === 2; // arkadan dolaşan uzun tur
    line.to(pose, { angle, duration: far ? 2.2 : 0.9, ease: 'sine.inOut' }).set(pose, { stop: i }, far ? '<0.5' : '<0.3')
      .set(pose, { rest: 1 }, far ? '<1.7' : '<0.6').to({}, { duration: 0.8 }).set(pose, { rest: 0 });
  });
  draw();
  ScrollTrigger.create({ trigger: root.parentElement, start: 'top top', end: '+=320%', pin: true, scrub: 0.6, animation: line, onUpdate: (s) => done.style.setProperty('--done', s.progress) });
  ScrollTrigger.refresh();
}
