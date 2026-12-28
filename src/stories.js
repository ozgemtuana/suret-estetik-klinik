// Deneyim hikâyeleri. ŞU AN HEPSİ ÖRNEK: gerçek hasta yok, metinler kurgu, videolar projenin kendi görsellerinden üretildi.
// Gerçek video eklemek için: public/video/<id>.mp4, <id>.webp (kapak), <id>.tr.vtt ve <id>.en.vtt dosyalarını değiştirin, metni güncelleyin ve
// hastanın yazılı izni alındıktan sonra real: true yapın. O zaman "Örnek içerik" etiketi kalkar. Yeni hikâye için aynı biçimde bir kayıt eklemek yeterlidir.
export const kinds = {
  nose: { op: 'nose', tr: 'Burun estetiği', en: 'Rhinoplasty' },
  lift: { op: 'lift', tr: 'Yüz germe', en: 'Face lift' },
  lips: { op: 'filler', tr: 'Dudak dolgusu', en: 'Lip filler' },
  breast: { tr: 'Meme estetiği', en: 'Breast surgery' },
  eyes: { op: 'eyelid', tr: 'Göz kapağı', en: 'Eyelid surgery' },
  jaw: { op: 'masseter', tr: 'Çene ve diş sıkma', en: 'Jaw and clenching' },
};
export const stories = {
  nefes: {
    kind: 'nose', doctor: 'ada', real: false, row: 'surgical',
    tr: { slug: 'rahat-bir-nefes', title: 'Rahat bir nefes', short: 'Yıllarca ağzından nefes alan bir danışanın karar süreci.', before: 'Spor yaparken çabuk yoruluyor, geceleri ağzı kuruyordu. Muayenede önce nefesi, sonra burnunun şekli konuşuldu.', day: 'Sabah kliniğe geldi. İşlem genel anesteziyle yapıldı, burnu atelle korundu.', after: 'İlk hafta dinlendi, atel kontrolde çıkarıldı. Şişliğin zamanla azalacağı baştan anlatılmıştı.' },
    en: { slug: 'an-easier-breath', title: 'An easier breath', short: 'How someone who breathed through the mouth for years decided.', before: 'Exercise tired them quickly and their mouth was dry at night. At the visit they talked about breathing first, shape second.', day: 'They came in the morning. The surgery was done under general anaesthesia and a splint protected the nose.', after: 'They rested the first week and the splint came off at the check-up. They knew from the start that swelling takes time to settle.' },
  },
  bakis: {
    kind: 'eyes', doctor: 'lale', real: false, row: 'surgical',
    tr: { slug: 'hafifleyen-bakis', title: 'Hafifleyen bakış', short: 'Akşamları göz kapakları ağırlaşan bir danışanın hikâyesi.', before: 'Okurken alnını kaldırdığını fark etmişti. Muayenede görme alanı da kontrol edildi.', day: 'İşlem yaklaşık bir saat sürdü. Aynı gün evine döndü.', after: 'İlk günlerde soğuk uygulama yaptı. Kontrolde dikişleri alındı.' },
    en: { slug: 'a-lighter-look', title: 'A lighter look', short: 'The story of someone whose eyelids felt heavy every evening.', before: 'They noticed they raised their forehead to read. The visit also checked their field of vision.', day: 'The procedure took about an hour and they went home the same day.', after: 'They used cold compresses in the first days. The stitches came out at the check-up.' },
  },
  ifade: {
    kind: 'lift', doctor: 'ada', real: false, row: 'surgical',
    tr: { slug: 'kendi-ifadesiyle', title: 'Kendi ifadesiyle', short: 'Başka biri gibi görünmekten çekinen bir danışan.', before: 'En büyük kaygısı ifadesini kaybetmekti. İz yerleri ayna karşısında tek tek gösterildi.', day: 'İşlem planı bir gece önce yeniden gözden geçirildi. Geceyi gözlem altında geçirdi.', after: 'İki hafta sosyal hayata ara verdi. Kontrollerde iyileşme fotoğrafla izlendi.' },
    en: { slug: 'still-their-own-face', title: 'Still their own face', short: 'Someone who was afraid of looking like another person.', before: 'Losing their expression was the biggest worry. Each scar line was shown in the mirror.', day: 'The plan was reviewed again the night before. They stayed overnight for observation.', after: 'They took two weeks off social life. Healing was followed with photos at check-ups.' },
  },
  denge: {
    kind: 'breast', doctor: 'ada', real: false, row: 'surgical',
    tr: { slug: 'kendi-olcusunde', title: 'Kendi ölçüsünde', short: 'Sırt ağrısı nedeniyle küçültme düşünen bir danışan.', before: 'Uzun süredir sırtı ağrıyordu. İlk görüşmede ağrısı, duruşu ve beklentisi konuşuldu.', day: 'Ameliyat genel anesteziyle yapıldı. Bir gece klinikte kaldı.', after: 'Birkaç hafta ağır kaldırmadı. Destekleyici sutyenini ne kadar süre takacağı kontrolde belirlendi.' },
    en: { slug: 'in-their-own-measure', title: 'In their own measure', short: 'Someone considering a reduction because of back pain.', before: 'Their back had hurt for a long time. The first visit covered pain, posture and expectations.', day: 'The surgery was done under general anaesthesia, with one night at the clinic.', after: 'No heavy lifting for a few weeks. The check-up decided how long to wear the support bra.' },
  },
  gulus: {
    kind: 'lips', doctor: 'lale', real: false, row: 'light',
    tr: { slug: 'azi-yeterli', title: 'Azı yeterli', short: 'İlk kez dolgu düşünen bir danışan.', before: 'Abartılı görünmekten korkuyordu. Küçük bir miktarla başlamaya karar verildi.', day: 'Uyuşturucu krem beklendi, uygulama yarım saat kadar sürdü.', after: 'Birkaç gün hafif şişlik oldu. İki hafta sonra ek miktar gerekmediğine birlikte karar verildi.' },
    en: { slug: 'a-little-is-enough', title: 'A little is enough', short: 'Someone thinking about filler for the first time.', before: 'They feared looking overdone, so the plan was to start with a small amount.', day: 'After the numbing cream, the treatment took about half an hour.', after: 'There was mild swelling for a few days. Two weeks later both agreed no more was needed.' },
  },
  gece: {
    kind: 'jaw', doctor: 'kerem', real: false, row: 'light',
    tr: { slug: 'sessiz-geceler', title: 'Sessiz geceler', short: 'Geceleri dişlerini sıkan bir danışan.', before: 'Sabahları çenesi yorgun uyanıyordu. Önce sıkmanın nedeni araştırıldı.', day: 'Çiğneme kası elle muayene edildi. Uygulama kısa sürdü, aynı gün işine döndü.', after: 'Etkinin birkaç haftada yerleşeceği anlatıldı. Gece plağı da plana eklendi.' },
    en: { slug: 'quiet-nights', title: 'Quiet nights', short: 'Someone who clenched their teeth at night.', before: 'They woke up with a tired jaw. The cause of the clenching was looked into first.', day: 'The chewing muscle was examined by hand. The treatment was short and they went back to work.', after: 'They were told the effect settles over a few weeks. A night guard was added to the plan.' },
  },
};
export const storyIds = Object.keys(stories);
