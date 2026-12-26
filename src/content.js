export const routes = {
  home: { tr: '/', en: '/en/' },
  treatments: { tr: '/tedaviler/', en: '/en/treatments/' },
  detail: { tr: '/tedaviler/implant/', en: '/en/treatments/implant/' },
  about: { tr: '/hakkimizda/', en: '/en/about/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
};
export const nav = ['home', 'treatments', 'about', 'contact'];

export const t = {
  tr: {
    jaw: { title: 'Dişinizi seçin', help: 'Modeli sürükleyerek çevirin, bir dişe dokunun.', tooth: 'Diş', none: 'Diş seçin', what: 'Ne yapmak istersiniz?', go: 'Randevu al', options: ['Muayene', 'Dolgu', 'Kanal tedavisi', 'İmplant', 'Beyazlatma'] },
    xray: { label: 'Röntgeninizi yükleyin', privacy: 'Dosya cihazınızdan çıkmaz.', demo: 'Örnek gösterim: görüntü analiz edilmez, işaretli dişler temsilîdir. Teşhis değildir.', marked: 'İşaretli dişler', price: 'Örnek fiyat aralığı', call: 'Net fiyat için bizi arayın.', slot: 'En yakın örnek randevu', tipsTitle: 'Randevuya kadar', tips: ['Ilık tuzlu suyla nazikçe çalkalayın.', 'Ağrı kesiciyi yalnızca prospektüsüne veya eczacınızın önerisine göre alın.', 'Diş etine aspirin koymayın.'], urgent: 'Yüzde şişlik, ateş, yutma veya nefes alma güçlüğü varsa beklemeyin: 112 veya acil servis.', doctor: 'Doktorunuza ulaşın', findings: { 36: ['Çürük şüphesi', 'Dolgu', '1.500 - 2.500 TL'], 46: ['Eksik diş', 'İmplant', '18.000 - 30.000 TL'], 48: ['Gömülü yirmilik', 'Muayene', '750 - 1.000 TL'] } },
    brand: 'Akıllı Klinik', skip: 'İçeriğe geç', menu: 'Menü', other: 'English',
    address: 'Örnek Mah. Sağlık Cad. No: 1, İstanbul', note: 'Ders projesi: klinik kurgusaldır.',
    home: { nav: 'Ana Sayfa', title: 'Akıllı Klinik | Diş Sağlığında Dijital Bakım', desc: 'Akıllı Klinik ile muayene, implant ve ortodonti tedavilerini inceleyin ve randevu isteyin.', h1: 'Her dişin bir planı var', lead: 'Dijital ölçüm ve açık tedavi planıyla her adımda ne olacağını bilirsiniz.', cta: 'Randevu iste' },
    treatments: { nav: 'Tedaviler', title: 'Tedaviler | Akıllı Klinik', desc: 'İmplant, ortodonti ve diş beyazlatma tedavilerimiz hakkında kısa bilgiler.', h1: 'Tedaviler', lead: 'İhtiyacınıza uygun tedaviyi seçin.' },
    detail: { nav: 'İmplant', title: 'İmplant Tedavisi | Akıllı Klinik', desc: 'İmplant tedavisi nedir, hangi adımlardan oluşur ve kimlere uygulanır.', h1: 'İmplant tedavisi', lead: 'Eksik dişin yerine çene kemiğine yerleştirilen vida ve üzerine takılan kuron.', steps: ['Muayene ve röntgen', 'İmplantın yerleştirilmesi', 'Kemikle kaynaşma süresi', 'Kuronun takılması'], stepsTitle: 'Tedavi adımları' },
    about: { nav: 'Hakkımızda', title: 'Hakkımızda | Akıllı Klinik', desc: 'Akıllı Klinik ekibini ve çalışma anlayışını tanıyın.', h1: 'Hakkımızda', lead: 'Amacımız tedaviyi anlaşılır ve konforlu hale getirmek.' },
    contact: { nav: 'İletişim', title: 'İletişim ve Randevu | Akıllı Klinik', desc: 'Randevu istemek veya soru sormak için iletişim formunu doldurun.', h1: 'İletişim', lead: 'Formu doldurun, size dönelim.' },
    cards: [['İmplant', 'Eksik dişler için kalıcı çözüm.'], ['Ortodonti', 'Tel veya şeffaf plak ile diş dizimi.'], ['Beyazlatma', 'Hekim kontrolünde diş rengi açma.']],
    form: { name: 'Ad Soyad', email: 'E-posta', message: 'Mesajınız', send: 'Gönder', ok: 'Mesajınız alındı. Teşekkürler!', eName: 'Lütfen adınızı yazın.', eEmail: 'Geçerli bir e-posta yazın.', eMessage: 'Mesaj en az 10 karakter olmalı.' },
  },
  en: {
    jaw: { title: 'Choose your tooth', help: 'Drag to rotate the model, then tap a tooth.', tooth: 'Tooth', none: 'Select a tooth', what: 'What would you like done?', go: 'Book', options: ['Check-up', 'Filling', 'Root canal', 'Implant', 'Whitening'] },
    xray: { label: 'Upload your X-ray', privacy: 'The file never leaves your device.', demo: 'Sample only: the image is not analysed and marked teeth are illustrative. This is not a diagnosis.', marked: 'Marked teeth', price: 'Sample price range', call: 'Call us for an exact price.', slot: 'Next sample appointment', tipsTitle: 'Until your visit', tips: ['Rinse gently with warm salt water.', 'Take painkillers only as the leaflet or your pharmacist advises.', 'Never place aspirin on the gum.'], urgent: 'Facial swelling, fever, or trouble swallowing or breathing: do not wait, call 112 or go to emergency care.', doctor: 'Reach your dentist', findings: { 36: ['Possible cavity', 'Filling', 'TRY 1,500 - 2,500'], 46: ['Missing tooth', 'Implant', 'TRY 18,000 - 30,000'], 48: ['Impacted wisdom tooth', 'Check-up', 'TRY 750 - 1,000'] } },
    brand: 'Smart Clinic', skip: 'Skip to content', menu: 'Menu', other: 'Türkçe',
    address: '1 Health Street, Sample District, Istanbul', note: 'Course project: the clinic is fictional.',
    home: { nav: 'Home', title: 'Smart Clinic | Digital Dental Care', desc: 'Explore check-ups, implants and orthodontics at Smart Clinic and request an appointment.', h1: 'Every tooth has a plan', lead: 'Digital scans and a clear treatment plan, so you know what happens at every step.', cta: 'Request appointment' },
    treatments: { nav: 'Treatments', title: 'Treatments | Smart Clinic', desc: 'Short guides to our implant, orthodontic and whitening treatments.', h1: 'Treatments', lead: 'Choose the treatment you need.' },
    detail: { nav: 'Implant', title: 'Dental Implants | Smart Clinic', desc: 'What a dental implant is, the steps involved and who it is for.', h1: 'Dental implants', lead: 'A screw placed in the jawbone to replace a missing tooth, topped with a crown.', steps: ['Examination and X-ray', 'Placing the implant', 'Healing into the bone', 'Fitting the crown'], stepsTitle: 'Treatment steps' },
    about: { nav: 'About', title: 'About | Smart Clinic', desc: 'Meet the Smart Clinic team and how we work.', h1: 'About us', lead: 'We aim to make treatment clear and comfortable.' },
    contact: { nav: 'Contact', title: 'Contact and Appointments | Smart Clinic', desc: 'Fill in the contact form to request an appointment or ask a question.', h1: 'Contact', lead: 'Fill in the form and we will get back to you.' },
    cards: [['Implants', 'A lasting fix for missing teeth.'], ['Orthodontics', 'Braces or clear aligners.'], ['Whitening', 'Dentist-supervised shade lift.']],
    form: { name: 'Full name', email: 'Email', message: 'Your message', send: 'Send', ok: 'Message received. Thank you!', eName: 'Please enter your name.', eEmail: 'Enter a valid email.', eMessage: 'Message must be at least 10 characters.' },
  },
};
