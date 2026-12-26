# Akıllı Klinik
Grafik Animasyon 1 finali: Türkçe/İngilizce, mobile-first estetik kliniği web sitesi.

**Teknolojiler:** Astro, HTML, CSS, JavaScript, Three.js, MediaPipe Face Landmarker

**Fikir:** Ziyaretçi 3D yüz modelinde veya kendi fotoğrafında bir görünüm seçer, aynada görür, planıyla randevu alır. Fotoğraf tarayıcıda işlenir.

**Kaynaklar:** 3D kafa taraması "Infinite", Lee Perry-Smith (CC BY 3.0, www.triplegangers.com). MediaPipe (Apache 2.0). Yazı tipleri: Marcellus, Hanken Grotesk (SIL OFL). public/img görselleri bu projenin kendi 3D sahnesinden üretildi.
**Canlı link:** (yayınlanınca eklenecek)

## Kurulum
    npm install
    npm run dev     # geliştirme
    npm run check   # build + link kontrolü

## Yapı
- `src/styles/tokens.css`: stil rehberi (renk, yazı, boşluk, köşe)
- `src/content.js`, `src/treatments.js`: Türkçe ve İngilizce metinler
- `src/components`: tekrar kullanılan parçalar
- `src/scripts/bust.js`: 3D yüz modeli (ten dokusu, gölge, deri altı ışık), `photo.js`: fotoğraf benzetimi, `mirror.js`: ayna arayüzü
