// Klinik saatleri: hafta içi 09.00 - 18.00, İstanbul saatiyle. 1 Ocak kapalı.
export const slots = ['09:30', '11:00', '13:30', '15:00', '16:30'];
export const workday = (d) => d.getDay() % 6 !== 0 && !(d.getMonth() === 0 && d.getDate() === 1);
export const istanbul = (now = new Date()) => new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Istanbul' }));
export const nextDays = (count, d = istanbul()) => { const days = []; d = new Date(d); while (days.length < count) { d.setDate(d.getDate() + 1); if (workday(d)) days.push(new Date(d)); } return days; };
// Örnek doluluk: güne göre değişen iki saat kapalı.
export const taken = (day, i) => i === day % 5 || i === (day * 3 + 1) % 5;
// Hekimin kendi takvimi: kliniğin dolu saatlerine ek olarak bir saati daha dolu olabilir. n: hekimin sırası, seçilmediyse -1.
export const busy = (day, i, n) => taken(day, i) || (n >= 0 && i === (day + n * 2 + 2) % 5);
export const firstFree = () => { const [d] = nextDays(1); return { d, time: slots.find((_, i) => !taken(d.getDate(), i)) }; };
export const isOpen = (d = istanbul()) => workday(d) && d.getHours() >= 9 && d.getHours() < 18;
export const opensNext = (d = istanbul()) => (workday(d) && d.getHours() < 9 ? d : nextDays(1, d)[0]);
