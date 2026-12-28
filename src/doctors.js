// Kurgusal hekimler. Soyadları "Örnek"; ameliyat sayısı, ödül ve gerçek kurum adı bilerek yok; kurum ve belge adları örnektir. does: yaptığı işlemler, sırası sayfadaki sıradır.
export const doctors = {
  ada: {
    slug: 'ada-ornek',
    does: ['nose', 'lift', 'eyelid', 'filler'],
    tr: {
      name: 'Op. Dr. Ada Örnek', field: 'Plastik, rekonstrüktif ve estetik cerrahi', say: 'Aynaya siz bakarsınız, ben önce sizi dinlerim.',
      intro: 'Burun ve yüz cerrahisinde önce şikâyeti dinler, gereksiz işlemi önermez.', about: 'İlk muayenede karar istemez. Size aynada neyin değişebileceğini, neyin değişmeyeceğini gösterir ve düşünmeniz için zaman bırakır.',
      jobs: [['Suret Estetik Klinik', 'Plastik cerrahi hekimi'], ['Örnek Şehir Hastanesi', 'Plastik cerrahi uzmanı'], ['Örnek Eğitim ve Araştırma Hastanesi', 'Uzmanlık eğitimi']], papers: ['Örnek Rinoplasti Kursu, katılım belgesi', 'Örnek Mikrocerrahi Eğitimi, katılım belgesi'], also: 'Meme estetiği',
      cv: [['Tıp eğitimi', 'Örnek Üniversitesi Tıp Fakültesi'], ['Uzmanlık', 'Örnek Eğitim ve Araştırma Hastanesi, plastik cerrahi'], ['İlgi alanı', 'Burun cerrahisi ve yüzün üst bölgesi'], ['Diller', 'Türkçe, İngilizce']],
      work: { nose: 'Nefes şikâyetiyle şekil şikâyetini aynı muayenede ele alır.', lift: 'Yüzün kendi ifadesini korumayı hedefler, iz yerlerini önceden gösterir.', eyelid: 'Göz kapağını kaşla birlikte değerlendirir.', filler: 'Dudakta az miktarla başlar, gerekirse kontrolde ekler.' },
    },
    en: {
      name: 'Dr. Ada Örnek', field: 'Plastic, reconstructive and aesthetic surgery', say: 'You look in the mirror. I listen to you first.',
      intro: 'Listens to the concern first and does not suggest a treatment you do not need.', about: 'Never asks for a decision at the first visit. Shows you in the mirror what can change and what cannot, then leaves you time to think.',
      jobs: [['Suret Aesthetic Clinic', 'Plastic surgeon'], ['Örnek City Hospital', 'Specialist in plastic surgery'], ['Örnek Training and Research Hospital', 'Residency']], papers: ['Örnek Rhinoplasty Course, certificate of attendance', 'Örnek Microsurgery Training, certificate of attendance'], also: 'Breast surgery',
      cv: [['Medical school', 'Örnek University Faculty of Medicine'], ['Specialty', 'Örnek Training and Research Hospital, plastic surgery'], ['Focus', 'Nose surgery and the upper face'], ['Languages', 'Turkish, English']],
      work: { nose: 'Looks at breathing and shape in the same examination.', lift: 'Aims to keep your own expression and shows you where the scars will be.', eyelid: 'Assesses the eyelid together with the brow.', filler: 'Starts with a small amount and adds at the check-up if needed.' },
    },
  },
  kerem: {
    slug: 'kerem-ornek',
    does: ['gum', 'masseter'],
    tr: {
      name: 'Dr. Dt. Kerem Örnek', field: 'Ağız, diş ve çene cerrahisi', say: 'Gülüşünüzü ağrınızdan ayrı düşünmem.',
      intro: 'Diş eti hattını ve çene kaslarını birlikte değerlendirir.', about: 'Estetik şikâyetin arkasında ağrı ya da diş sıkma olup olmadığına bakar. Gerekirse tedaviyi diş hekiminizle birlikte planlar.',
      jobs: [['Suret Estetik Klinik', 'Ağız, diş ve çene cerrahı'], ['Örnek Ağız ve Diş Sağlığı Merkezi', 'Çene cerrahisi uzmanı']], papers: ['Örnek Diş Eti Estetiği Kursu, katılım belgesi', 'Örnek Çene Eklemi Eğitimi, katılım belgesi'],
      cv: [['Diş hekimliği eğitimi', 'Örnek Üniversitesi Diş Hekimliği Fakültesi'], ['Uzmanlık', 'Örnek Üniversitesi, ağız, diş ve çene cerrahisi'], ['İlgi alanı', 'Diş eti estetiği ve diş sıkma'], ['Diller', 'Türkçe, Almanca']],
      work: { gum: 'Diş eti hattını gülerken ve konuşurken ayrı ayrı inceler.', masseter: 'Diş sıkmanın nedenini araştırır, gerekirse gece plağıyla birlikte planlar.' },
    },
    en: {
      name: 'Dr. Kerem Örnek', field: 'Oral and maxillofacial surgery', say: 'I never look at your smile apart from your pain.',
      intro: 'Looks at the gum line and the jaw muscles together.', about: 'Checks whether pain or clenching lies behind the aesthetic concern and plans with your dentist when needed.',
      jobs: [['Suret Aesthetic Clinic', 'Oral and maxillofacial surgeon'], ['Örnek Dental Health Centre', 'Specialist in jaw surgery']], papers: ['Örnek Gum Contouring Course, certificate of attendance', 'Örnek Jaw Joint Training, certificate of attendance'],
      cv: [['Dental school', 'Örnek University Faculty of Dentistry'], ['Specialty', 'Örnek University, oral and maxillofacial surgery'], ['Focus', 'Gum contouring and teeth clenching'], ['Languages', 'Turkish, German']],
      work: { gum: 'Studies the gum line both while you smile and while you talk.', masseter: 'Looks for the cause of clenching and plans a night guard alongside if needed.' },
    },
  },
  lale: {
    slug: 'lale-ornek',
    does: ['eyelid', 'eyebag', 'botox', 'filler', 'masseter'],
    tr: {
      name: 'Op. Dr. Lale Örnek', field: 'Plastik cerrahi, göz çevresi', say: 'Dinlenmiş görünmek başka biri olmak değildir.',
      intro: 'Göz çevresinde dinlenmiş ama doğal bir görünümü hedefler.', about: 'Önce ameliyatsız seçeneği anlatır. Ameliyat gerekiyorsa nedenini ve iyileşme günlerini açıkça söyler.',
      jobs: [['Suret Estetik Klinik', 'Göz çevresi cerrahisi'], ['Örnek Üniversite Hastanesi', 'Plastik cerrahi uzmanı'], ['Örnek Şehir Hastanesi', 'Uzmanlık eğitimi']], papers: ['Örnek Göz Kapağı Cerrahisi Kursu, katılım belgesi', 'Örnek Enjeksiyon Uygulamaları Eğitimi, katılım belgesi'],
      cv: [['Tıp eğitimi', 'Örnek Üniversitesi Tıp Fakültesi'], ['Uzmanlık', 'Örnek Şehir Hastanesi, plastik cerrahi'], ['İlgi alanı', 'Göz çevresi cerrahisi ve ameliyatsız uygulamalar'], ['Diller', 'Türkçe, İngilizce, Rusça']],
      work: { eyelid: 'Görme alanını etkileyen kapak düşüklüğünü ayrıca değerlendirir.', eyebag: 'Torba ile gölgeyi ayırt eder, her göz altına ameliyat önermez.', botox: 'Kaş hareketini koruyacak dozu hedefler.', filler: 'Dudağın kendi sınırını izler.', masseter: 'Çiğneme kasını elle muayene eder, dozu buna göre planlar.' },
    },
    en: {
      name: 'Dr. Lale Örnek', field: 'Plastic surgery, eye area', say: 'Looking rested is not looking like someone else.',
      intro: 'Aims for a rested but natural look around the eyes.', about: 'Explains the non-surgical option first. If surgery is needed, says why and how many days recovery takes.',
      jobs: [['Suret Aesthetic Clinic', 'Eye area surgery'], ['Örnek University Hospital', 'Specialist in plastic surgery'], ['Örnek City Hospital', 'Residency']], papers: ['Örnek Eyelid Surgery Course, certificate of attendance', 'Örnek Injectables Training, certificate of attendance'],
      cv: [['Medical school', 'Örnek University Faculty of Medicine'], ['Specialty', 'Örnek City Hospital, plastic surgery'], ['Focus', 'Eye area surgery and non-surgical treatments'], ['Languages', 'Turkish, English, Russian']],
      work: { eyelid: 'Checks separately whether the drooping lid affects your field of vision.', eyebag: 'Tells a bag from a shadow and does not suggest surgery for every case.', botox: 'Aims for a dose that keeps your brows moving.', filler: 'Follows the natural border of the lip.', masseter: 'Examines the chewing muscle by hand and plans the dose from that.' },
    },
  },
};
export const doctorIds = Object.keys(doctors);
