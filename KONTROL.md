# Kontrol (27.12.2026, yerel sürüm)

**Tahmini puan şu an: 61 / 100.** Eksik puanların neredeyse tamamı PSD, yayın ve GitHub'dan. Notu hoca verir, bu benim tahminim.

| Madde | Puan | Durum | Kanıt | Yapılacak |
|---|---|---|---|---|
| 1.1 Grid, hizalama ve boşluk PSD ile aynı, 12 kolon | 6 | ❌ | Sitede 12 kolon var (`src/styles/global.css` .cols), karşılaştıracak PSD yok | PSD hazırlanacak |
| 1.2 Renk ve font stil rehberiyle aynı | 6 | ❌ | Değerler `src/styles/tokens.css` içinde, PSD stil rehberi yok | Stil rehberi sayfası PSD'ye |
| 1.3 Hiyerarşi, bölüm sırası tasarımdaki gibi | 5 | ❌ | PSD yok | PSD |
| 1.4 Raporda PSD ve site yan yana | 3 | ❌ | Rapor yok | Aşama 4 |
| 2.1 Değerler tek yerde | 4 | ✅ | `src/styles/tokens.css` | |
| 2.2 Düğme durumları, form elemanları | 3 | ✅ | `global.css` .btn hover/focus/disabled, iletişim ve randevu testi | |
| 2.3 Tekrar eden parçalar bileşen | 3 | ✅ | `src/components/` | |
| 3.1 Sayfalar dolu, lorem ipsum yok | 5 | ✅ | 30 sayfa + 404 | |
| 3.2 Menü, aktif sayfa, hamburger | 4 | ✅ | İşlev testi, Esc ile kapanıyor | |
| 3.3 TR/EN eksiksiz, dil sayfada kalıyor | 3 | ✅ | İşlev testi. 404 iki dili tek sayfada gösteriyor, menüsü Türkçe | İngilizce adreste 404 menüsü İngilizce olsun |
| 3.4 Form doğrulama, 404 | 3 | ✅ | İletişim testi, 404 yanıtı doğrulandı | |
| 4.1 390/768/1440, yatay kaydırma yok | 6 | ✅ | 31 sayfa x 3 genişlik; ayrıca 7 sayfada 320, 360, 1024, 1920 | |
| 4.2 Mobil görünüm mobil tasarımla aynı | 5 | ❌ | Mobil PSD yok | PSD: ana sayfa, açık menü, detay |
| 4.3 44 px, okunabilir metin, görsel oranı | 4 | ✅ | 31 sayfa denetimi | |
| 5.1 Layer Comps durumları sitede | 4 | ❌ | Durumlar sitede var, PSD'de Layer Comps yok | PSD |
| 5.2 Geçişler, kaydırma, mikro etkileşim | 4 | ✅ | 3D anlatım testte 60 fps; küre işlemlerde dağılıp randevuda birleşiyor | |
| 5.3 Hareket azaltma | 2 | ✅ | Azaltılmış hareket testi | |
| 6.1 Semantik etiketler, başlık sırası | 3 | ✅ | 31 sayfa denetimi | |
| 6.2 Alt metni, label | 3 | ✅ | 30 sayfada etiketsiz alan 0, 31 sayfada alt metinsiz görsel 0 | |
| 6.3 Klavye, odak, kontrast | 2 | ✅ | Klavye testi, Lighthouse kontrast | |
| 6.4 Lighthouse erişilebilirlik ≥ 90 | 2 | ✅ | Ölçülen 6 sayfada 100 (yerel) | Canlıda tekrar |
| 7.1 Ayrı title, description, OG | 3 | ⚠️ | 30 sayfada hepsi farklı; OG adresi geçici alan adı | Canlı adres yazılacak |
| 7.2 sitemap, robots, JSON-LD, llms.txt | 3 | ⚠️ | Dosyalar var, adresler geçici | Canlı adres yazılacak |
| 7.3 WebP, boyut, lazy | 2 | ✅ | `public/img` WebP (paylaşım görseli JPG) | |
| 7.4 Lighthouse performans ≥ 80, SEO ≥ 90 | 2 | ✅ | Mobil performans 95–100, SEO 100 (yerel) | Canlıda tekrar |
| 8.1 Canlı adres | 4 | ❌ | Yayında değil | Aşama 4 |
| 8.2 GitHub, zamana yayılmış ≥ 10 commit | 4 | ❌ | Yerelde 40'tan fazla commit, hepsi 26–27 Aralık; GitHub'da değil | Gerçek commit'lerle devam, tarihler değiştirilmez |
| 8.3 README | 2 | ⚠️ | Tanım, teknoloji, kurulum var | Canlı link |

## Tasarım ile site arasındaki farklar
`tasarim/` klasörü ve PSD bulunmadığı için karşılaştırma yapılamadı.

## İçerik riskleri
Çözüldü (27.12): öncesi/sonrası sürgüsü ve işlem ücretleri kaldırıldı ("muayenede yazılı verilir"), yönetmeliğin istediği uyarı cümlesi her sayfada, kurgusal hekim bölümü, gizlilik sayfası, telefon (örnek), WhatsApp taslağı ve harita eklendi, portreler ve ürünler etiketlendi.
- Klinik kurgusal olduğu için gerçek hekim bilgisi, telefon ve adres yok; sayfada açıkça yazıyor.
- `src/components/Compare.astro` ve `*-before/-after.webp` görselleri artık kullanılmıyor (silmek için onay bekliyor).
- İngilizce yanlış adreste 404 sayfası iki dili birlikte gösteriyor, menüsü Türkçe.
- Gerçek telefonda denenmedi.
