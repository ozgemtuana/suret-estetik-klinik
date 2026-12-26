export const routes = {
  home: { tr: '/', en: '/en/' },
  treatments: { tr: '/tedaviler/', en: '/en/treatments/' },
  detail: { tr: '/tedaviler/burun-estetigi/', en: '/en/treatments/rhinoplasty/' },
  booking: { tr: '/randevu/', en: '/en/booking/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
};
export const nav = ['home', 'treatments', 'booking', 'contact'];

// Bölge -> büst üzerindeki merkez (birim küre x,y). Sıra, t[lang].areas ile aynı.
export const points = { botox: [0, 0.5], eyelid: [-0.32, 0.17], eyebag: [0.32, 0.01], nose: [0, -0.1], lift: [-0.55, -0.12], gum: [-0.16, -0.43], filler: [0.06, -0.5], masseter: [0.55, -0.52] };

export const t = {
  tr: {
    studio: { title: 'Kendi yüzünüzde deneyin', lead: 'Önden çekilmiş bir fotoğraf yükleyin, sürgüleri oynatın, farkı görün.', upload: 'Fotoğraf yükle', privacy: 'Fotoğraf cihazınızdan çıkmaz, hiçbir yere gönderilmez.', loading: 'Yüz noktaları bulunuyor…', noface: 'Yüz bulunamadı. Önden, aydınlık bir fotoğraf deneyin.', error: 'Fotoğraf işlenemedi. Başka bir tarayıcı veya fotoğraf deneyin.', compare: 'Basılı tut: öncesi', reset: 'Sıfırla', note: 'Basit bir görsel benzetimdir, gerçek sonucu göstermez ve garanti etmez.' },
    brand: 'Akıllı Klinik', skip: 'İçeriğe geç', menu: 'Menü', other: 'English',
    address: 'Örnek Mah. Sağlık Cad. No: 1, İstanbul', note: 'Ders projesi: klinik, fiyatlar ve randevu saatleri kurgusaldır.',
    home: { nav: 'Ana Sayfa', title: 'Akıllı Klinik | Estetik ve Fonksiyon', desc: 'Yüz estetiği, masseter botoksu ve diş eti estetiği: bölgeyi seçin, işlemi inceleyin, randevu isteyin.', h1: 'Aynada siz, biraz daha rahat', lead: 'Görünümünüz için de günlük hayatı zorlaştıran şikâyetler için de açık bir plan.', cta: 'Randevu al' },
    treatments: { nav: 'İşlemler', title: 'İşlemler | Akıllı Klinik', desc: 'Burun estetiği, botoks, dolgu, yüz germe, göz kapağı, gözaltı ve diş eti estetiği.', h1: 'İşlemler', lead: 'Merak ettiğiniz işlemi inceleyin.' },
    detail: { nav: 'Burun estetiği', title: 'Burun Estetiği | Akıllı Klinik', desc: 'Burun estetiği kimler içindir, hangi adımlardan oluşur.', h1: 'Burun estetiği', lead: 'Burnun şeklini düzenler; eğrilik varsa nefes almayı da kolaylaştırabilir.', steps: ['Muayene ve beklenti görüşmesi', 'Görüntüleme ve planlama', 'Ameliyat', 'İyileşme ve kontroller'], stepsTitle: 'Süreç' },
    booking: { nav: 'Randevu', title: 'Online Randevu | Akıllı Klinik', desc: 'İşlemi ve günü seçip online randevu isteği oluşturun.', h1: 'Online randevu', lead: 'İşlemi ve uygun olduğunuz günü seçin.' },
    contact: { nav: 'İletişim', title: 'İletişim | Akıllı Klinik', desc: 'Sorularınız için Akıllı Klinik iletişim formu.', h1: 'İletişim', lead: 'Sorunuzu yazın, size dönelim.' },
    map: { title: 'Görünümünüzü seçin', help: 'Büstte bir bölgeye dokunun veya listeden seçin, sonra istediğiniz görünümü işaretleyin. Çevirmek için sürükleyin.', front: 'Önden', side: 'Profilden', want: 'Nasıl olsun?', plan: 'Planınız', empty: 'Henüz bir değişiklik seçmediniz.', total: 'Toplam örnek aralık', together: 'İşlemlerin birlikte yapılıp yapılamayacağına hekim muayenede karar verir.', price: 'Örnek fiyat aralığı', slot: 'En yakın örnek randevu', warn: 'Temsilî modeldir, sonucu garanti etmez. İşleme uygunluk hekim muayenesiyle belirlenir.', go: 'Bu plan için randevu al' },
    areas: {
      botox: ['Alın', 'Botoks', 'Mimik çizgilerini yumuşatır.', [4000, 8000], ['Şu anki', 'Pürüzsüz alın']],
      eyelid: ['Göz kapağı', 'Göz kapağı estetiği', 'Sarkan kapak görüş alanını daraltabilir; fazlalık alınır.', [25000, 45000], ['Şu anki', 'Açık bakış']],
      eyebag: ['Gözaltı', 'Gözaltı torbası işlemi', 'Yorgun görünüme yol açan torbalanmayı azaltır.', [20000, 40000], ['Şu anki', 'Dinlenmiş gözaltı']],
      nose: ['Burun', 'Burun estetiği', 'Şekli düzenler, gerekirse nefes sorununa da bakılır.', [60000, 120000], ['Şu anki', 'Düz burun sırtı', 'Hafif kalkık uç']],
      lift: ['Yanak ve çene hattı', 'Yüz germe', 'Sarkmayı toparlar.', [80000, 150000], ['Şu anki', 'Belirgin elmacık']],
      gum: ['Diş eti', 'Diş eti estetiği', 'Gülerken fazla görünen veya düzensiz diş etini dengeler.', [5000, 15000], ['Şu anki', 'Dengeli gülüş']],
      filler: ['Dudak ve çevresi', 'Dolgu', 'Hacim kazandırır, derin çizgileri azaltır.', [5000, 10000], ['Şu anki', 'Dengeli dudak', 'Dolgun dudak']],
      masseter: ['Çene kası', 'Masseter botoksu', 'Diş sıkma ve buna bağlı çene ağrısını azaltmaya yardımcı olabilir.', [5000, 9000], ['Şu anki', 'İnce çene hattı']],
    },
    compare: { title: 'Öncesi ve sonrası', label: 'Karşılaştırma sürgüsü', before: 'Öncesi', after: 'Sonrası', note: 'Temsilî çizimdir, gerçek hasta sonucu değildir.' },
    form: { name: 'Ad Soyad', email: 'E-posta', message: 'Mesajınız', treatment: 'İşlem', date: 'Tarih', choose: 'Seçin', send: 'Gönder', ok: 'Talebiniz alındı. Teşekkürler!', eName: 'Lütfen adınızı yazın.', eEmail: 'Geçerli bir e-posta yazın.', eMessage: 'Mesaj en az 10 karakter olmalı.', eTreatment: 'Bir işlem seçin.', eDate: 'Bugünden sonraki bir tarih seçin.' },
  },
  en: {
    studio: { title: 'Try it on your own face', lead: 'Upload a front-facing photo, move the sliders and see the difference.', upload: 'Upload photo', privacy: 'Your photo never leaves your device.', loading: 'Finding face points…', noface: 'No face found. Try a well-lit, front-facing photo.', error: 'The photo could not be processed. Try another browser or photo.', compare: 'Hold: before', reset: 'Reset', note: 'A simple visual mock-up. It neither shows nor promises a real result.' },
    brand: 'Smart Clinic', skip: 'Skip to content', menu: 'Menu', other: 'Türkçe',
    address: '1 Health Street, Sample District, Istanbul', note: 'Course project: the clinic, prices and appointment times are fictional.',
    home: { nav: 'Home', title: 'Smart Clinic | Aesthetics and Function', desc: 'Facial aesthetics, masseter botox and gum contouring: pick an area, read about it, request a visit.', h1: 'Still you, just more at ease', lead: 'A clear plan for how you look and for the complaints that make daily life harder.', cta: 'Book a visit' },
    treatments: { nav: 'Treatments', title: 'Treatments | Smart Clinic', desc: 'Rhinoplasty, botox, fillers, face lift, eyelid, under-eye and gum aesthetics.', h1: 'Treatments', lead: 'Read about the treatment you are curious about.' },
    detail: { nav: 'Rhinoplasty', title: 'Rhinoplasty | Smart Clinic', desc: 'Who rhinoplasty is for and the steps involved.', h1: 'Rhinoplasty', lead: 'Reshapes the nose; if it is deviated, it can also make breathing easier.', steps: ['Examination and goals', 'Imaging and planning', 'Surgery', 'Recovery and check-ups'], stepsTitle: 'The process' },
    booking: { nav: 'Booking', title: 'Online Booking | Smart Clinic', desc: 'Choose a treatment and a day to request an appointment online.', h1: 'Online booking', lead: 'Choose a treatment and a day that suits you.' },
    contact: { nav: 'Contact', title: 'Contact | Smart Clinic', desc: 'Contact form for your questions to Smart Clinic.', h1: 'Contact', lead: 'Send your question and we will get back to you.' },
    map: { title: 'Choose your look', help: 'Tap an area on the bust or pick it from the list, then choose the look you want. Drag to rotate.', front: 'Front', side: 'Profile', want: 'How should it look?', plan: 'Your plan', empty: 'You have not chosen a change yet.', total: 'Total sample range', together: 'A doctor decides at examination whether treatments can be combined.', price: 'Sample price range', slot: 'Next sample appointment', warn: 'Illustrative model, not a promised result. Suitability is decided at examination.', go: 'Book this plan' },
    areas: {
      botox: ['Forehead', 'Botox', 'Softens expression lines.', [4000, 8000], ['Current', 'Smooth forehead']],
      eyelid: ['Eyelid', 'Eyelid surgery', 'A drooping lid can narrow your view; the excess is removed.', [25000, 45000], ['Current', 'Open gaze']],
      eyebag: ['Under eye', 'Eye bag treatment', 'Reduces the puffiness that makes you look tired.', [20000, 40000], ['Current', 'Rested under eyes']],
      nose: ['Nose', 'Rhinoplasty', 'Reshapes the nose and checks breathing if needed.', [60000, 120000], ['Current', 'Straight bridge', 'Slightly lifted tip']],
      lift: ['Cheek and jawline', 'Face lift', 'Tightens sagging.', [80000, 150000], ['Current', 'Defined cheekbones']],
      gum: ['Gums', 'Gum contouring', 'Balances gums that show too much or unevenly when you smile.', [5000, 15000], ['Current', 'Balanced smile']],
      filler: ['Lips and around', 'Filler', 'Adds volume and eases deep lines.', [5000, 10000], ['Current', 'Balanced lips', 'Fuller lips']],
      masseter: ['Jaw muscle', 'Masseter botox', 'May help with teeth clenching and the jaw ache it causes.', [5000, 9000], ['Current', 'Slimmer jawline']],
    },
    compare: { title: 'Before and after', label: 'Comparison slider', before: 'Before', after: 'After', note: 'Illustrative drawing, not a real patient result.' },
    form: { name: 'Full name', email: 'Email', message: 'Your message', treatment: 'Treatment', date: 'Date', choose: 'Choose', send: 'Send', ok: 'Request received. Thank you!', eName: 'Please enter your name.', eEmail: 'Enter a valid email.', eMessage: 'Message must be at least 10 characters.', eTreatment: 'Choose a treatment.', eDate: 'Choose a date from today on.' },
  },
};
