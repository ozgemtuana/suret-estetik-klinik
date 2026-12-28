# Suret Estetik Klinik
Web final projesi: Türkçe/İngilizce, mobile-first estetik kliniği web sitesi.

**Teknolojiler:** Astro, HTML, CSS, JavaScript, Three.js, GSAP ScrollTrigger, MediaPipe Face Landmarker

**Fikir:** Ziyaretçi kadın ya da erkek portresini seçer ya da kendi fotoğrafını yükler, bir görünüm dener, planıyla randevu alır. Fotoğraf tarayıcıda işlenir. Klinik ve hekimler kurgusaldır; işlem ücreti ve öncesi/sonrası görseli bilerek yoktur.

**Kaynaklar:** Kadın ve erkek portreleri: yapay zekâ üretimi, gerçek kişiler değil (GPT Image 2.6, vidIQ üzerinden). Üç hekim portresi: yapay zekâ üretimi, gerçek kişiler değil (GPT Image 2.6, vidIQ üzerinden). Kadının ve erkeğin 360 derece dönüşü: aynı portrelerden yapay zekâ videoları (MiniMax H3, vidIQ üzerinden), 90'ar kareye bölündü. Klinik fotoğrafları (karşılama, muayene odası): yapay zekâ üretimi (GPT Image 2.6, vidIQ üzerinden). Bakım ürünleri: bu proje için Three.js ile modellendi ve çizildi. MediaPipe (Apache 2.0). Yazı tipleri: Instrument Serif ve Inter (SIL OFL). Diğer public/img görselleri portrelerden bu projenin kendi koduyla üretildi.
**Canlı link:** https://suret-estetik-klinik.vercel.app

## Kurulum
    npm install
    npm run dev     # geliştirme
    npm run check   # build + link kontrolü

## Yapı
- `src/styles/tokens.css`: stil rehberi (renk, yazı, boşluk, köşe)
- `src/content.js`, `src/treatments.js`: Türkçe ve İngilizce metinler
- `src/components`: tekrar kullanılan parçalar
- `src/doctors.js`: kurgusal hekimler, özgeçmişleri ve yaptıkları işlemler
- `src/scripts/spin.js`: 360 derece dönen kareler, `photo.js`: fotoğraf benzetimi, `cart.js`: sepet (yalnızca tarayıcıda durur), `clinic.js`: çalışma ve randevu saatleri, `mirror.js`: ayna arayüzü ve plan kartı
- `src/regions.js`, `src/scripts/face3d.js`: 3D Keşif. Bölge eklemek ya da işlemini değiştirmek için yalnızca `regions.js` yeterli. Yüzde denenen görünümler de aynı dosyadaki `shapes` listesinde
- `src/stories.js`, `public/video`: hikâyeler. Şu an hepsi örnek (`real: false`); gerçek video ekleme adımları dosyanın başında yazılı
- `api/mesaj.js`: iletişim ve randevu formlarını e-postaya çeviren sunucu işlevi. Alıcı adresi Vercel'deki `MAIL_TO` ayarındadır, kodda yazmaz. Ayar yoksa onay ekranı bilgilerin gönderilmediğini açıkça yazar
- `src/shards.js`, `src/components/Orb.astro`: sayfa boyunca dağılıp birleşen cam küre
- `src/scripts/silk.js`: hero sahnesi (ipek, cam küreler, ışık), `story.js`: kaydırınca dönen 3D anlatım, `lines.js`: satır satır başlıklar

## Tasarım
`tasarim/onizleme`: Photoshop dosyalarının görüntüleri (ana sayfa, 3D Keşif, burun estetiği, hekimler, randevu; masaüstü ve mobil) ve stil rehberi. Sonu `-0`, `-1` ile bitenler Layer Comps durumlarıdır. PSD dosyaları büyük olduğu için teslim dosyasındadır.

## Kullanılan 3D modeller

"3D Head Scan by Lee Perry-Smith" (Infinite-Realities), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). three.js örneklerindeki dosyadan alındı; saç, renk ve ışık bu proje için eklendi (`public/3d/erkek.glb`).

Kadın yüzü [MakeHuman](https://github.com/makehumancommunity/makehuman) temel modelinden (CC0) bu proje için biçimlendirildi; saç, topuz ve kirpikler eklendi (`public/3d/kadin.glb`).
