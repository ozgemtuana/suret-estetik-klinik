# Akıllı Klinik
Grafik Animasyon 1 finali: Türkçe/İngilizce, mobile-first estetik kliniği web sitesi.

**Teknolojiler:** Astro, HTML, CSS, JavaScript, Three.js, MediaPipe Face Landmarker

**Fikir:** Ziyaretçi kadın portresini ya da erkek 3D yüzünü seçer (arayüz rengi de değişir) ya da kendi fotoğrafını yükler, bir görünüm dener, planıyla randevu alır. Fotoğraf tarayıcıda işlenir.

**Kaynaklar:** Kadın portresi: yapay zekâ üretimi, gerçek bir kişi değil (GPT Image 2.6, vidIQ üzerinden). Kadın modeli: MakeHuman (CC0). Erkek modeli: "Infinite" kafa taraması, Lee Perry-Smith (CC BY 3.0, www.triplegangers.com), ten dokusu düzenlendi. MediaPipe (Apache 2.0). Yazı tipleri: Hanken Grotesk (SIL OFL). public/img görselleri bu projenin kendi 3D sahnesinden üretildi.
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
