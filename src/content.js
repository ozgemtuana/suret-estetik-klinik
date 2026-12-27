import { treatments } from './treatments.js';

export const ids = Object.keys(treatments);
export const routes = {
  home: { tr: '/', en: '/en/' },
  treatments: { tr: '/tedaviler/', en: '/en/treatments/' },
  ...Object.fromEntries(ids.map((id) => [id, { tr: `/tedaviler/${treatments[id].tr.slug}/`, en: `/en/treatments/${treatments[id].en.slug}/` }])),
  booking: { tr: '/randevu/', en: '/en/booking/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
};
export const nav = ['home', 'treatments', 'booking', 'contact'];
export const money = (lang, [a, b]) => {
  const f = new Intl.NumberFormat(lang, { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 });
  return `${f.format(a)} - ${f.format(b)}`;
};

export const t = {
  tr: {
    brand: 'Suret', skip: 'İçeriğe geç', menu: 'Menüyü aç', close: 'Menüyü kapat', navLabel: 'Ana menü', other: 'English',
    address: 'Örnek Mah. Sağlık Cad. No: 1, İstanbul', hours: 'Hafta içi 09.00 - 18.00',
    note: 'Bu site "Akıllı Klinik" konulu bir ders projesidir. Klinik, fiyatlar ve randevu saatleri kurgusaldır.',
    credit: 'Portreler yapay zekâyla üretildi, gerçek kişiler değildir.',
    footTitle: 'Aklınıza yatan bir şey oldu mu?', footCta: 'Muayene günü seçin',
    home: { nav: 'Ayna', title: 'Suret Estetik Klinik | Estetiği önce aynada görün', desc: 'Fotoğrafınızı yükleyin, burun, dudak, göz çevresi ve çene işlemlerinin yüzünüzde nasıl durabileceğini görün.' },
    treatments: { nav: 'İşlemler', title: 'İşlemler | Suret Estetik Klinik', desc: 'Burun, göz kapağı, masseter botoksu, diş eti, göz altı, alın botoksu, dudak dolgusu ve yüz germe.', h1: 'İşlemler', lead: 'Kimi günü kolaylaştırır, kimi aynadaki yorgunluğu alır. Şikâyetinizden başlayın.' },
    booking: { nav: 'Randevu', title: 'Online randevu | Suret Estetik Klinik', desc: 'İşlemleri, günü ve saati seçin, muayene randevunuzu oluşturun.', h1: 'Muayene randevusu', lead: 'Üç kısa adım. Kararı muayeneden sonra verirsiniz.' },
    contact: { nav: 'İletişim', title: 'İletişim | Suret Estetik Klinik', desc: 'Sorunuzu yazın veya kliniğe uğrayın: adres, çalışma saatleri ve iletişim formu.', h1: 'Bize yazın', lead: 'İşlemler, iyileşme süresi ya da aklınıza takılan başka bir şey.' },
    hero: { h1: ['Karar vermeden', 'önce aynaya bakın'], lead: 'Burun, göz çevresi, dudak ve yüz hattı için muayene. Önce görünümü deneyin, sonra gününüzü seçin.', tryTitle: 'Aynada deneyin', tryText: 'Portreyle ya da kendi fotoğrafınızla' },
    mirror: {
      h1: 'Yeni görünümünüzü deneyin', lead: 'Fotoğrafınızı yükleyin ya da hazır yüzle başlayın. Seçtiğiniz görünüm aynada hemen belirir.',
      kind: 'Model', woman: 'Kadın', man: 'Erkek',
      upload: 'Fotoğrafımı yükle', another: 'Başka fotoğraf', privacy: 'Fotoğraf cihazınızda işlenir, hiçbir yere gönderilmez.',
      alt: 'Karşıya bakan yüz portresi', altPhoto: 'Aynadaki fotoğrafınız', hold: 'Basılı tutun: ilk hali', three: '360° çevir', spinning: 'Dönüş hazırlanıyor…', back: 'Portreye dön', turn: 'Çevir', still: 'Hareketi durdur',
      loading: 'Yüzünüz aynaya yerleşiyor…', noface: 'Yüz bulunamadı. Önden çekilmiş, aydınlık bir fotoğraf deneyin.', error: 'Fotoğraf açılamadı. JPG veya PNG bir fotoğraf deneyin.',
      pick: 'Nereye bakalım?', now: 'Şu anki', price: 'Örnek fiyat', more: 'İşlemi incele', noview: 'Bu işlem gülerken belli olur, aynada gösterilmez. Plana ekleyip muayenede konuşabilirsiniz.',
      one: 'işlem', many: 'işlem', go: 'Randevu al', reset: 'Temizle', warn: 'Görüntüler temsilîdir, sonuç vaadi değildir. Uygunluğa hekim karar verir.',
    },
    looks: { nose: ['Düz sırt', 'Düz ve kalkık'], eyelid: ['Hafif açık', 'Açık bakış'], masseter: ['Yumuşak hat', 'İnce hat'], gum: ['Plana ekle'], eyebag: ['Daha düz', 'Dinlenmiş'], botox: ['Yumuşak', 'Pürüzsüz'], filler: ['Dengeli', 'Dolgun'], lift: ['Toparlanmış', 'Belirgin hat'] },
    groups: { function: 'Günü kolaylaştıranlar', look: 'Dinlenmiş gösterenler' },
    familiar: { h2: 'Hangisi size tanıdık geliyor?', lead: 'Estetik her zaman görünümle ilgili değil. Bazen rahat nefes almak, bazen sabah çene ağrısıyla uyanmamak.' },
    compare: { h2: 'Aynı yüz, iki hali', lead: 'Çizgiyi sürükleyin.', label: 'Öncesi ve sonrası karşılaştırma çizgisi', before: 'Öncesi', after: 'Sonrası', note: 'Temsilî görüntüdür, gerçek hasta sonucu değildir.' },
    light: { label: 'Işık', studio: 'Stüdyo', day: 'Gün ışığı', night: 'Akşam' },
    plan: { h2: 'Planınız', lead: 'Aynada seçtikleriniz. Randevuya bu listeyle gidersiniz.', duration: 'Süre', recovery: 'Günlük hayata dönüş', price: 'Örnek fiyat', total: 'Toplam örnek aralık', go: 'Bu planla randevu al' },
    story: { h2: 'Yüz tek açıdan ibaret değil', lead: 'Muayenede yüzünüze dört bir yandan bakılır. Kaydırın, birlikte bakalım.', more: 'İşlemi incele' },
    cards: { prev: 'Önceki işlemler', next: 'Sonraki işlemler' },
    journey: { h2: 'Randevudan iyileşmeye yolculuk', steps: [['Gününüzü seçin', 'İşlem, gün ve saat. Üç kısa adım.'], ['Planınız hazır bekler', 'Aynada seçtiğiniz işlemleri hekim muayeneden önce görür.'], ['Hekim yüzünüze bakar', 'Neyin uygun olduğunu, neyin olmadığını ve nedenini açıkça söyler.'], ['Karar sizin', 'Net fiyatı ve iyileşme süresini alırsınız. Düşünmek için acele yok.'], ['İyileşmeniz izlenir', 'Kontrol muayenelerinde nasıl iyileştiğinize birlikte bakılır.']], range: 'Günlük hayata ne zaman dönülür?', rangeNote: 'Genel aralıklardır. Size özel süreyi muayenede hekim söyler.', day: 'gün' },
    calm: { h2: 'İyileşme takvimi', lead: 'Günleri kaydırın.', label: 'İyileşme günü', day: (n) => `${n}. gün`, zero: 'İşlem günü', check: 'Kontrol', rest: ['İyileşme sürüyor', 'Bu günleri dinlenmeye ayırın. Bakımı nasıl yapacağınızı hekiminiz anlatır.'], back: ['Günlük hayata dönüş aralığı', 'Günlük düzeninize dönmenizin beklendiği günler.'], same: 'Aynı gün günlük hayatınıza dönebilirsiniz.', note: 'Genel bilgidir. Süreyi muayenede hekiminiz belirler.' },
    detail: { about: 'İşlem nedir?', forWhom: 'Kimler düşünür?', steps: 'Adım adım', duration: 'Süre', anesthesia: 'Anestezi', recovery: 'Günlük hayata dönüş', price: 'Örnek fiyat aralığı', caution: 'Önce söyleyin', book: 'Bu işlem için randevu al', mirror: 'Aynada dene', others: 'Diğer işlemler' },
    form: { name: 'Ad soyad', email: 'E-posta', message: 'Mesajınız', send: 'Mesajı gönder', ok: 'Mesajınız alındı. En geç bir iş günü içinde yanıtlarız.', eName: 'Adınızı ve soyadınızı yazın.', eEmail: 'E-posta adresini ad@ornek.com biçiminde yazın.', eMessage: 'Mesajınız en az 10 karakter olsun.' },
    book: { s1: 'Ne konuşalım?', s2: 'Hangi gün, saat kaçta?', s3: 'Size nasıl ulaşalım?', day: 'Gün', time: 'Saat', full: 'dolu', summary: 'Randevunuz', none: 'Henüz işlem seçmediniz.', total: 'Toplam örnek aralık', send: 'Randevuyu oluştur', eOps: 'En az bir işlem seçin.', eDay: 'Bir gün seçin.', eTime: 'Bir saat seçin.', okTitle: 'Randevunuz oluşturuldu', ok: 'Muayene günü görüşmek üzere. Bu bir ders projesi olduğu için gerçek bir kayıt yapılmadı.', painTitle: 'O güne kadar ağrınız olursa', pain: 'Yüzde hızla artan şişlik, ateş, nefes veya yutma güçlüğü varsa randevuyu beklemeyin, 112’yi arayın. Diğer durumlarda kliniğe yazın, hekim yönlendirsin.' },
    lost: { title: 'Sayfa bulunamadı | Suret Estetik Klinik', h1: 'Aynada kimse yok', lead: 'Aradığınız sayfa taşınmış ya da hiç olmamış.', back: 'Aynaya dön' },
  },
  en: {
    brand: 'Suret', skip: 'Skip to content', menu: 'Open menu', close: 'Close menu', navLabel: 'Main menu', other: 'Türkçe',
    address: '1 Health Street, Sample District, Istanbul', hours: 'Weekdays 09:00 - 18:00',
    note: 'This site is a course project on the topic "Smart Clinic". The clinic, prices and appointment times are fictional.',
    credit: 'The people in the portraits are AI-generated, not real.',
    footTitle: 'Did something catch your eye?', footCta: 'Pick an examination day',
    home: { nav: 'Mirror', title: 'Suret Aesthetic Clinic | See it in the mirror first', desc: 'Upload your photo and see how nose, lip, eye and jaw treatments might sit on your own face.' },
    treatments: { nav: 'Treatments', title: 'Treatments | Suret Aesthetic Clinic', desc: 'Rhinoplasty, eyelid surgery, masseter botox, gum contouring, under-eye bags, forehead botox, lip filler and face lift.', h1: 'Treatments', lead: 'Some make the day easier, some take the tiredness out of the mirror. Start from what bothers you.' },
    booking: { nav: 'Booking', title: 'Online booking | Suret Aesthetic Clinic', desc: 'Choose treatments, a day and a time to book your examination.', h1: 'Book an examination', lead: 'Three short steps. You decide after the examination.' },
    contact: { nav: 'Contact', title: 'Contact | Suret Aesthetic Clinic', desc: 'Send a question or drop by: address, opening hours and contact form.', h1: 'Write to us', lead: 'About treatments, recovery or anything else on your mind.' },
    hero: { h1: ['Look in the mirror', 'before you decide'], lead: 'Examinations for the nose, eye area, lips and facial contour. Try the look first, then pick your day.', tryTitle: 'Try it in the mirror', tryText: 'With our portrait or your own photo' },
    mirror: {
      h1: 'Try your new look', lead: 'Upload your photo or start with ours. The look you choose appears in the mirror right away.',
      kind: 'Model', woman: 'Woman', man: 'Man',
      upload: 'Upload my photo', another: 'Another photo', privacy: 'Your photo is processed on your device and never sent anywhere.',
      alt: 'Portrait of a face looking straight ahead', altPhoto: 'Your photo in the mirror', hold: 'Hold: how it was', three: 'Turn 360°', spinning: 'Preparing the turn…', back: 'Back to the portrait', turn: 'Turn', still: 'Pause motion',
      loading: 'Placing your face in the mirror…', noface: 'No face found. Try a bright photo taken from the front.', error: 'The photo could not be opened. Try a JPG or PNG.',
      pick: 'Where shall we look?', now: 'Current', price: 'Sample price', more: 'About this treatment', noview: 'This one shows when you smile, so the mirror leaves it out. Add it to your plan and discuss it at the examination.',
      one: 'treatment', many: 'treatments', go: 'Book', reset: 'Clear', warn: 'Images are illustrative and promise no result. A doctor decides what suits you.',
    },
    looks: { nose: ['Straight bridge', 'Straight, lifted'], eyelid: ['Slightly open', 'Open gaze'], masseter: ['Soft line', 'Slim line'], gum: ['Add to plan'], eyebag: ['Flatter', 'Rested'], botox: ['Softer', 'Smooth'], filler: ['Balanced', 'Full'], lift: ['Lifted', 'Defined'] },
    groups: { function: 'To make the day easier', look: 'To look rested' },
    familiar: { h2: 'Which one sounds familiar?', lead: 'Aesthetics is not always about looks. Sometimes it is breathing easily, or waking up without a sore jaw.' },
    compare: { h2: 'One face, two states', lead: 'Drag the line.', label: 'Before and after comparison line', before: 'Before', after: 'After', note: 'Illustrative image, not a real patient result.' },
    light: { label: 'Light', studio: 'Studio', day: 'Daylight', night: 'Evening' },
    plan: { h2: 'Your plan', lead: 'What you chose in the mirror. You take this list to your appointment.', duration: 'Duration', recovery: 'Back to daily life', price: 'Sample price', total: 'Total sample range', go: 'Book with this plan' },
    story: { h2: 'A face is more than one angle', lead: 'At the examination your face is looked at from every side. Scroll and look with us.', more: 'About this treatment' },
    cards: { prev: 'Previous treatments', next: 'Next treatments' },
    journey: { h2: 'From booking to recovery', steps: [['Pick your day', 'Treatment, day and time. Three short steps.'], ['Your plan is waiting', 'The doctor sees what you chose in the mirror before the examination.'], ['The doctor looks at your face', 'You hear what suits you, what does not, and why.'], ['You decide', 'You leave with an exact price and recovery time. There is no rush.'], ['Your recovery is followed', 'At check-ups we look together at how you are healing.']], range: 'When do you return to daily life?', rangeNote: 'These are general ranges. The doctor tells you your own at the examination.', day: 'days' },
    calm: { h2: 'Recovery calendar', lead: 'Slide through the days.', label: 'Recovery day', day: (n) => `Day ${n}`, zero: 'Treatment day', check: 'Check-up', rest: ['Healing continues', 'Keep these days for rest. Your doctor explains the aftercare.'], back: ['Back to daily life', 'The days when you are expected to return to your routine.'], same: 'You can return to daily life the same day.', note: 'General information. Your doctor sets the exact time at the examination.' },
    detail: { about: 'What is it?', forWhom: 'Who considers it?', steps: 'Step by step', duration: 'Duration', anesthesia: 'Anaesthesia', recovery: 'Back to daily life', price: 'Sample price range', caution: 'Tell us first', book: 'Book this treatment', mirror: 'Try it in the mirror', others: 'Other treatments' },
    form: { name: 'Full name', email: 'Email', message: 'Your message', send: 'Send message', ok: 'Message received. We reply within one working day.', eName: 'Enter your first and last name.', eEmail: 'Enter the email like name@example.com.', eMessage: 'Write at least 10 characters.' },
    book: { s1: 'What shall we talk about?', s2: 'Which day and time?', s3: 'How can we reach you?', day: 'Day', time: 'Time', full: 'full', summary: 'Your appointment', none: 'No treatment chosen yet.', total: 'Total sample range', send: 'Create appointment', eOps: 'Choose at least one treatment.', eDay: 'Choose a day.', eTime: 'Choose a time.', okTitle: 'Your appointment is set', ok: 'See you at the examination. As this is a course project, nothing was actually recorded.', painTitle: 'If you are in pain before then', pain: 'With fast-growing facial swelling, fever, or trouble breathing or swallowing, do not wait: call 112. Otherwise write to the clinic and a doctor will guide you.' },
    lost: { title: 'Page not found | Suret Aesthetic Clinic', h1: 'Nobody in the mirror', lead: 'The page you are looking for has moved or never existed.', back: 'Back to the mirror' },
  },
};
