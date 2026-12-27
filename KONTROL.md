# Kontrol (27.12.2026, yerel sürüm)

**Tahmini puan şu an: 87 / 100.** Eksik puanlar rapor, yayın ve GitHub'dan. Notu hoca verir, bu benim tahminim.

| Madde | Puan | Durum | Kanıt | Yapılacak |
|---|---|---|---|---|
| 1.1 Grid, hizalama ve boşluk PSD ile aynı, 12 kolon | 6 | ✅ | `tasarim/01-03` (1440 px, 12 kolon kılavuz ve gizli IZGARA grubu); piksel farkı %0,05–0,32 | |
| 1.2 Renk ve font stil rehberiyle aynı | 6 | ✅ | `tasarim/07-stil-rehberi.psd` = `src/styles/tokens.css` | |
| 1.3 Hiyerarşi, bölüm sırası tasarımdaki gibi | 5 | ✅ | PSD grupları site bölümleriyle aynı sırada | |
| 1.4 Raporda PSD ve site yan yana | 3 | ❌ | Rapor yok | Aşama 4 |
| 2.1 Değerler tek yerde | 4 | ✅ | `src/styles/tokens.css` | |
| 2.2 Düğme durumları, form elemanları | 3 | ✅ | `global.css` .btn hover/focus/disabled, iletişim ve randevu testi | |
| 2.3 Tekrar eden parçalar bileşen | 3 | ✅ | `src/components/` | |
| 3.1 Sayfalar dolu, lorem ipsum yok | 5 | ✅ | 30 sayfa + 404 | |
| 3.2 Menü, aktif sayfa, hamburger | 4 | ✅ | İşlev testi, Esc ile kapanıyor | |
| 3.3 TR/EN eksiksiz, dil sayfada kalıyor | 3 | ✅ | İşlev testi. İngilizce adreste 404 de İngilizce | |
| 3.4 Form doğrulama, 404 | 3 | ✅ | İletişim testi, 404 yanıtı doğrulandı | |
| 4.1 390/768/1440, yatay kaydırma yok | 6 | ✅ | 31 sayfa x 3 genişlik; ayrıca 7 sayfada 320, 360, 1024, 1920 | |
| 4.2 Mobil görünüm mobil tasarımla aynı | 5 | ✅ | `tasarim/04-06` (390 px): ana sayfa, açık menü, detay; piksel farkı %0,04–0,76 | |
| 4.3 44 px, okunabilir metin, görsel oranı | 4 | ✅ | 31 sayfa denetimi | |
| 5.1 Layer Comps durumları sitede | 4 | ✅ | Hover, gece ışığı, kaydırıcı, açık soru, ayna, seçili/hatalı form, açık menü | |
| 5.2 Geçişler, kaydırma, mikro etkileşim | 4 | ✅ | 3D anlatım testte 60 fps; küre işlemlerde dağılıp randevuda birleşiyor | |
| 5.3 Hareket azaltma | 2 | ✅ | Azaltılmış hareket testi | |
| 6.1 Semantik etiketler, başlık sırası | 3 | ✅ | 31 sayfa denetimi | |
| 6.2 Alt metni, label | 3 | ✅ | 30 sayfada etiketsiz alan 0, 31 sayfada alt metinsiz görsel 0 | |
| 6.3 Klavye, odak, kontrast | 2 | ✅ | Klavye testi, Lighthouse kontrast | |
| 6.4 Lighthouse erişilebilirlik ≥ 90 | 2 | ✅ | Ölçülen 6 sayfada 100 (yerel) | Canlıda tekrar |
| 7.1 Ayrı title, description, OG | 3 | ⚠️ | 30 sayfada hepsi farklı; OG adresi geçici alan adı | Canlı adres yazılacak |
| 7.2 sitemap, robots, JSON-LD, llms.txt | 3 | ⚠️ | Dosyalar var, adresler geçici | Canlı adres yazılacak |
| 7.3 WebP, boyut, lazy | 2 | ✅ | `public/img` WebP (paylaşım görseli JPG) | |
| 7.4 Lighthouse performans ≥ 80, SEO ≥ 90 | 2 | ✅ | Mobil performans 94–100, SEO 100 (yerel) | Canlıda tekrar |
| 8.1 Canlı adres | 4 | ❌ | Yayında değil | Aşama 4 |
| 8.2 GitHub, zamana yayılmış ≥ 10 commit | 4 | ❌ | Yerelde 40'tan fazla commit, hepsi 26–27 Aralık; GitHub'da değil | Gerçek commit'lerle devam, tarihler değiştirilmez |
| 8.3 README | 2 | ⚠️ | Tanım, teknoloji, kurulum var | Canlı link |

## Tasarım ile site arasındaki farklar
PSD'ler sitenin hareketsiz halinden, katmanlı ve düzenlenebilir yazıyla hazırlandı. Yedi dosyada fark %1'in altında; kalan fark sabit zemin bulutları ve yazı kenarlarından. Cam panellerin arkasındaki bulanıklık PSD'de yok, 3D sahne durağan görselle gösterildi.

## İçerik riskleri
Çözüldü (27.12): öncesi/sonrası sürgüsü ve işlem ücretleri kaldırıldı ("muayenede yazılı verilir"), yönetmeliğin istediği uyarı cümlesi her sayfada, kurgusal hekim bölümü, gizlilik sayfası, telefon (örnek), WhatsApp taslağı ve harita eklendi, portreler ve ürünler etiketlendi.
- Klinik kurgusal olduğu için gerçek hekim bilgisi, telefon ve adres yok; sayfada açıkça yazıyor.
- Kullanılmayan öncesi/sonrası bileşeni ve 28 görseli silindi.
- Açılış ekranı 12 gerçek ekran boyutunda (320–1440) iki dilde denendi; ışık düğmelerinin "Aynada deneyin" ile çakışması giderildi.
- Gerçek telefonda denenmedi.
