# Yapılacaklar (teslim: link 29.12.2026'da, 23.59'da kapanır)

## Senden gerekenler
- [ ] Tasarım onayı; grafik animasyon finali için PSD'ye aktarım
- [x] Konu: yüz estetiği, aynada deneme
- [ ] Öğrenci no, ad soyad, cep telefonu, vesikalık fotoğraf
- [ ] GitHub ve YouTube hesabı; https://github.com/Erokan hesabına takip isteği
- [ ] Teams formunu göndermek

## Site
- [x] İskelet: TR/EN, ortak bileşenler, tema dosyası, form, 404, SEO dosyaları
- [x] Ayna tasarımı (lavanta / çelik mavisi tema, yapay zekâ kadın portresi, 360 derece dönüş), fotoğraf denemesi, randevu, 8 işlem sayfası
- [x] Yeniden tasarım (27.12): ad "Suret", lila/koyu mor palet, ipek hero ve ışık seçimi, açılış sahnesi, plan kartı, kayan kartlar, 3D anlatım, yolculuk, iyileşme takvimi, yeni iç sayfalar
- [x] Klinik ve mağaza (27.12): açık/kapalı durumu, hızlı randevu çubuğu, klinik turu, çalışma saatleri, en yakın boş saat, hazırlık listesi, danışma penceresi; 9 bakım ürünü, süzgeç, sepet çekmecesi ve sepet sayfası (tarayıcıda saklanır, ödeme alınmaz)
- [x] Antalya sürümü (27.12): parçalanan cam küre ve mercek, kurgusal hekim, sık sorulanlar, şehir dışından gelenler, temsilî harita, WhatsApp taslağı, gizlilik sayfası; işlem ücretleri ve öncesi/sonrası kaldırıldı
- [x] İstekler (27.12 akşam): iç sayfalara ayrı girişler, aynada "Deneyin" balonu, yazıların arkasına saydam 3D cam, kadına 360 derece dönüş, İngilizce 404
- [x] "Hangisi sizsiniz?": aynı yüz aynada, selfie'de (telefon uzaklığı sürgüsü) ve başkalarının gözünde; kendi fotoğrafıyla da çalışır
- [x] Hareketli arayüz: tarama geçişi, kayan çerçeve, derinlik, kaydırma ve sayfa geçişi animasyonları (hareketi azalt ayarına uyar)
- [x] Görseller WebP, OG görseli
- [x] Yüz haritası, randevu sayfası
- [x] 390 / 768 / 1440 taşma, klavye ve form testleri
- [ ] Gerçek telefonda ve gerçek yüz fotoğrafıyla deneme
- [x] Lighthouse mobil, yerelde (27.12): performans ana sayfa 95, işlemler 97, detay 98, iletişim 99, gizlilik 99, bakım 100, sepet 100; erişilebilirlik ve SEO hepsinde 100. Yayında tekrar ölç

## Yayın ve teslim
- [ ] GitHub repo (public), en az 10 anlamlı commit
- [ ] Yayın (GitHub Pages / Vercel), gerçek adresi SITE_URL, robots.txt, llms.txt'ye yaz
- [ ] Rapor: OgrenciNo-Ad_Soyad-WEB-FINAL.docx (PSD-site yan yana, Lighthouse, AI araçları, kaynaklar)
- [ ] Video 3-5 dk, sesli, zaman damgalı açıklama
- [ ] OgrenciNo-WEB-FINAL.zip (node_modules/dist yok, <300 MB, Türkçe karakter yok) -> uzantı .pdf

## Kullanılan yapay zekâ görseli (rapor için)
- 360 derece dönüş (kadın ve erkek): portrelerden MiniMax H3 ile üretilen videolar (vidIQ), 90'ar kareye bölündü; zemin, göz kırpma ve eksik açı kendi betiğimizle düzeltildi.
- Kadın ve erkek portreleri: GPT Image 2.6, vidIQ üzerinden. Gerçek kişiler değil; işlem ve öncesi/sonrası görselleri bu portrelerden sitenin kendi koduyla üretildi.
- Klinik fotoğrafları (karşılama, muayene odası): vidIQ üzerinden üretildi, gerçek yer değil. Bakım ürünü görselleri: kendi Three.js sahnemizin çıktısı.

## Kullanılan skill'ler (rapor için)
- website-design:web-review
- `frontend-design`: renk, yazı ve yerleşim kararları
- `ui-design-review:ui-review`: ekran ekran hata denetimi (plan çubuğu, başlık kırılımı, mobil buton)
- `impeccable` (polish): yapışan menü, danışma düğmesinin çakışması, detay sayfası düzeni, tekrar eden etiketler
- `ponytail`: kodu kısa tutma

## Tasarım referansı (rapor için)
- Kullanıcının verdiği estetik cerrah sitesi görseli (tasarımcı: @des_by_lis / @uielizza): renk havası, cam panel ve tarama çerçevesi fikri. Yerleşim, metin, 3D modeller ve etkileşim bu projeye ait.
