export const routes = {
  home: { tr: '/', en: '/en/' },
  treatments: { tr: '/tedaviler/', en: '/en/treatments/' },
  detail: { tr: '/tedaviler/burun-estetigi/', en: '/en/treatments/rhinoplasty/' },
  booking: { tr: '/randevu/', en: '/en/booking/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
};
export const nav = ['home', 'treatments', 'booking', 'contact'];

// Yüz haritasındaki noktalar: id -> 400x500 çizimdeki konum. Sıra, t[lang].areas ile aynı.
export const points = { botox: [200, 108], eyelid: [148, 190], eyebag: [252, 236], nose: [200, 270], lift: [100, 292], gum: [200, 342], filler: [254, 376], masseter: [306, 330] };

export const t = {
  tr: {
    brand: 'Akıllı Klinik', skip: 'İçeriğe geç', menu: 'Menü', other: 'English',
    address: 'Örnek Mah. Sağlık Cad. No: 1, İstanbul', note: 'Ders projesi: klinik, fiyatlar ve randevu saatleri kurgusaldır.',
    home: { nav: 'Ana Sayfa', title: 'Akıllı Klinik | Estetik ve Fonksiyon', desc: 'Yüz estetiği, masseter botoksu ve diş eti estetiği: bölgeyi seçin, işlemi inceleyin, randevu isteyin.', h1: 'Aynada siz, biraz daha rahat', lead: 'Görünümünüz için de günlük hayatı zorlaştıran şikâyetler için de açık bir plan.', cta: 'Randevu al' },
    treatments: { nav: 'İşlemler', title: 'İşlemler | Akıllı Klinik', desc: 'Burun estetiği, botoks, dolgu, yüz germe, göz kapağı, gözaltı ve diş eti estetiği.', h1: 'İşlemler', lead: 'Merak ettiğiniz işlemi inceleyin.' },
    detail: { nav: 'Burun estetiği', title: 'Burun Estetiği | Akıllı Klinik', desc: 'Burun estetiği kimler içindir, hangi adımlardan oluşur.', h1: 'Burun estetiği', lead: 'Burnun şeklini düzenler; eğrilik varsa nefes almayı da kolaylaştırabilir.', steps: ['Muayene ve beklenti görüşmesi', 'Görüntüleme ve planlama', 'Ameliyat', 'İyileşme ve kontroller'], stepsTitle: 'Süreç' },
    booking: { nav: 'Randevu', title: 'Online Randevu | Akıllı Klinik', desc: 'İşlemi ve günü seçip online randevu isteği oluşturun.', h1: 'Online randevu', lead: 'İşlemi ve uygun olduğunuz günü seçin.' },
    contact: { nav: 'İletişim', title: 'İletişim | Akıllı Klinik', desc: 'Sorularınız için Akıllı Klinik iletişim formu.', h1: 'İletişim', lead: 'Sorunuzu yazın, size dönelim.' },
    map: { title: 'Bölgenizi seçin', help: 'Yüzde bir noktaya veya listeden bir bölgeye dokunun.', price: 'Örnek fiyat aralığı', call: 'Net fiyat muayenede belirlenir.', slot: 'En yakın örnek randevu', warn: 'İşleme uygunluk ancak hekim muayenesiyle belirlenir.', go: 'Bu işlem için randevu al' },
    areas: {
      botox: ['Alın', 'Botoks', 'Mimik çizgilerini yumuşatır.', '4.000 - 8.000 TL'],
      eyelid: ['Göz kapağı', 'Göz kapağı estetiği', 'Sarkan kapak görüş alanını daraltabilir; fazlalık alınır.', '25.000 - 45.000 TL'],
      eyebag: ['Gözaltı', 'Gözaltı torbası işlemi', 'Yorgun görünüme yol açan torbalanmayı azaltır.', '20.000 - 40.000 TL'],
      nose: ['Burun', 'Burun estetiği', 'Şekli düzenler, gerekirse nefes sorununa da bakılır.', '60.000 - 120.000 TL'],
      lift: ['Yanak ve çene hattı', 'Yüz germe', 'Sarkmayı toparlar.', '80.000 - 150.000 TL'],
      gum: ['Diş eti', 'Diş eti estetiği', 'Gülerken fazla görünen veya düzensiz diş etini dengeler.', '5.000 - 15.000 TL'],
      filler: ['Dudak ve çevresi', 'Dolgu', 'Hacim kazandırır, derin çizgileri azaltır.', '5.000 - 10.000 TL'],
      masseter: ['Çene kası', 'Masseter botoksu', 'Diş sıkma ve buna bağlı çene ağrısını azaltmaya yardımcı olabilir.', '5.000 - 9.000 TL'],
    },
    compare: { title: 'Öncesi ve sonrası', label: 'Karşılaştırma sürgüsü', before: 'Öncesi', after: 'Sonrası', note: 'Temsilî çizimdir, gerçek hasta sonucu değildir.' },
    form: { name: 'Ad Soyad', email: 'E-posta', message: 'Mesajınız', treatment: 'İşlem', date: 'Tarih', choose: 'Seçin', send: 'Gönder', ok: 'Talebiniz alındı. Teşekkürler!', eName: 'Lütfen adınızı yazın.', eEmail: 'Geçerli bir e-posta yazın.', eMessage: 'Mesaj en az 10 karakter olmalı.', eTreatment: 'Bir işlem seçin.', eDate: 'Bugünden sonraki bir tarih seçin.' },
  },
  en: {
    brand: 'Smart Clinic', skip: 'Skip to content', menu: 'Menu', other: 'Türkçe',
    address: '1 Health Street, Sample District, Istanbul', note: 'Course project: the clinic, prices and appointment times are fictional.',
    home: { nav: 'Home', title: 'Smart Clinic | Aesthetics and Function', desc: 'Facial aesthetics, masseter botox and gum contouring: pick an area, read about it, request a visit.', h1: 'Still you, just more at ease', lead: 'A clear plan for how you look and for the complaints that make daily life harder.', cta: 'Book a visit' },
    treatments: { nav: 'Treatments', title: 'Treatments | Smart Clinic', desc: 'Rhinoplasty, botox, fillers, face lift, eyelid, under-eye and gum aesthetics.', h1: 'Treatments', lead: 'Read about the treatment you are curious about.' },
    detail: { nav: 'Rhinoplasty', title: 'Rhinoplasty | Smart Clinic', desc: 'Who rhinoplasty is for and the steps involved.', h1: 'Rhinoplasty', lead: 'Reshapes the nose; if it is deviated, it can also make breathing easier.', steps: ['Examination and goals', 'Imaging and planning', 'Surgery', 'Recovery and check-ups'], stepsTitle: 'The process' },
    booking: { nav: 'Booking', title: 'Online Booking | Smart Clinic', desc: 'Choose a treatment and a day to request an appointment online.', h1: 'Online booking', lead: 'Choose a treatment and a day that suits you.' },
    contact: { nav: 'Contact', title: 'Contact | Smart Clinic', desc: 'Contact form for your questions to Smart Clinic.', h1: 'Contact', lead: 'Send your question and we will get back to you.' },
    map: { title: 'Pick an area', help: 'Tap a dot on the face or an area in the list.', price: 'Sample price range', call: 'The exact price is set at examination.', slot: 'Next sample appointment', warn: 'Only a doctor’s examination can tell whether a treatment suits you.', go: 'Book this treatment' },
    areas: {
      botox: ['Forehead', 'Botox', 'Softens expression lines.', 'TRY 4,000 - 8,000'],
      eyelid: ['Eyelid', 'Eyelid surgery', 'A drooping lid can narrow your view; the excess is removed.', 'TRY 25,000 - 45,000'],
      eyebag: ['Under eye', 'Eye bag treatment', 'Reduces the puffiness that makes you look tired.', 'TRY 20,000 - 40,000'],
      nose: ['Nose', 'Rhinoplasty', 'Reshapes the nose and checks breathing if needed.', 'TRY 60,000 - 120,000'],
      lift: ['Cheek and jawline', 'Face lift', 'Tightens sagging.', 'TRY 80,000 - 150,000'],
      gum: ['Gums', 'Gum contouring', 'Balances gums that show too much or unevenly when you smile.', 'TRY 5,000 - 15,000'],
      filler: ['Lips and around', 'Filler', 'Adds volume and eases deep lines.', 'TRY 5,000 - 10,000'],
      masseter: ['Jaw muscle', 'Masseter botox', 'May help with teeth clenching and the jaw ache it causes.', 'TRY 5,000 - 9,000'],
    },
    compare: { title: 'Before and after', label: 'Comparison slider', before: 'Before', after: 'After', note: 'Illustrative drawing, not a real patient result.' },
    form: { name: 'Full name', email: 'Email', message: 'Your message', treatment: 'Treatment', date: 'Date', choose: 'Choose', send: 'Send', ok: 'Request received. Thank you!', eName: 'Please enter your name.', eEmail: 'Enter a valid email.', eMessage: 'Message must be at least 10 characters.', eTreatment: 'Choose a treatment.', eDate: 'Choose a date from today on.' },
  },
};
