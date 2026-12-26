# Akıllı Klinik
Grafik Animasyon 1 finali: Türkçe/İngilizce, mobile-first estetik kliniği web sitesi.

**Teknolojiler:** Astro, HTML, CSS, JavaScript, Three.js, MediaPipe Face Landmarker

**Fikir:** Ziyaretçi kadın ya da erkek portresini seçer (arayüz rengi de değişir) ya da kendi fotoğrafını yükler, bir görünüm dener, planıyla randevu alır. Fotoğraf tarayıcıda işlenir.

**Kaynaklar:** Kadın ve erkek portreleri: yapay zekâ üretimi, gerçek kişiler değil (GPT Image 2.6, vidIQ üzerinden). Portrelerin derinlik haritaları: Depth Anything V2 Small (Apache 2.0) ve MediaPipe noktaları. Parlak büst görselleri: kadın MakeHuman (CC0), erkek "Infinite", Lee Perry-Smith (CC BY 3.0, www.triplegangers.com), malzemesi değiştirildi. MediaPipe (Apache 2.0). Yazı tipleri: Hanken Grotesk (SIL OFL). Diğer public/img görselleri portrelerden bu projenin kendi koduyla üretildi.
**Canlı link:** (yayınlanınca eklenecek)

## Kurulum
    npm install
    npm run dev     # geliştirme
    npm run check   # build + link kontrolü

## Yapı
- `src/styles/tokens.css`: stil rehberi (renk, yazı, boşluk, köşe)
- `src/content.js`, `src/treatments.js`: Türkçe ve İngilizce metinler
- `src/components`: tekrar kullanılan parçalar
- `src/scripts/turn.js`: portreyi derinlik haritasıyla üç boyutlu çevirir, `photo.js`: fotoğraf benzetimi, `mirror.js`: ayna arayüzü
