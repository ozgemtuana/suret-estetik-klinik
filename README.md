# Suret Estetik Klinik
Grafik Animasyon 1 finali: Türkçe/İngilizce, mobile-first estetik kliniği web sitesi.

**Teknolojiler:** Astro, HTML, CSS, JavaScript, Three.js, GSAP ScrollTrigger, MediaPipe Face Landmarker

**Fikir:** Ziyaretçi kadın ya da erkek portresini seçer ya da kendi fotoğrafını yükler, bir görünüm dener, planıyla randevu alır. Fotoğraf tarayıcıda işlenir.

**Kaynaklar:** Kadın ve erkek portreleri: yapay zekâ üretimi, gerçek kişiler değil (GPT Image 2.6, vidIQ üzerinden). Erkeğin 360 derece dönüşü: aynı portreden yapay zekâ videosu (MiniMax H3, vidIQ üzerinden), 90 kareye bölündü. MediaPipe (Apache 2.0). Yazı tipleri: Instrument Serif ve Inter (SIL OFL). Diğer public/img görselleri portrelerden bu projenin kendi koduyla üretildi.
**Canlı link:** (yayınlanınca eklenecek)

## Kurulum
    npm install
    npm run dev     # geliştirme
    npm run check   # build + link kontrolü

## Yapı
- `src/styles/tokens.css`: stil rehberi (renk, yazı, boşluk, köşe)
- `src/content.js`, `src/treatments.js`: Türkçe ve İngilizce metinler
- `src/components`: tekrar kullanılan parçalar
- `src/scripts/spin.js`: 360 derece dönen kareler, `photo.js`: fotoğraf benzetimi, `mirror.js`: ayna arayüzü ve plan kartı
- `src/scripts/silk.js`: hero sahnesi (ipek, cam küreler, ışık), `story.js`: kaydırınca dönen 3D anlatım, `lines.js`: satır satır başlıklar
