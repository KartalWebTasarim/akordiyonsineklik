'use client'

const steps = [
  {
    num: '01',
    title: 'Ölçüm & Teknik Analiz',
    desc: 'Sipariş formu veya WhatsApp üzerinden pencere / kapı ölçülerinizi iletirsiniz. Teknik ekibimiz profil seçimi ve mekanizma kararını sizinle birlikte verir. Herhangi bir yerde hataya yer yoktur; ölçüler çift kontrol edilir.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h18v18H3z"/><path d="M8 12h8"/><path d="M12 8v8"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Fabrikada Üretim',
    desc: 'Onaylanan ölçüler Gebze üretim hattına aktarılır. Alüminyum profiller CNC tezgâhta kesilir, özel kaplama banyosundan geçirilir. File, profil ve mekanizma parçaları ayrı ayrı kalite kontrolden geçer.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Demonte Paketleme',
    desc: 'Bitmiş ürünler fabrikada demonte hâle getirilir. Her parça köpük ara yüzey ve karton katmanlarla ayrılarak şoka dayanıklı kutu içine yerleştirilir. Montaj vidası ve kılavuz kağıt kutunun içindedir.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Adrese Hızlı Teslimat',
    desc: 'Türkiye genelinde anlaşmalı kargo / nakliye ile adrese teslim yapılır. Avrupa ülkeleri için uluslararası lojistik ortakları devreye girer; 4-10 iş günü içinde kapınıza ulaşır.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Profesyonel Montaj',
    desc: 'Sertifikalı montajcımız belirlenen gün ve saatte evinizde ya da iş yerinizde hazır olur. Ortalama 45-90 dakikada kurulum tamamlanır. Montaj sonrası çalışma testi yapılır ve kullanım eğitimi verilir.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
  },
  {
    num: '06',
    title: 'Garanti & Satış Sonrası',
    desc: 'Tüm ürünler için 2 yıl üretim garantisi verilir. Mekanizma arızası, profil deformasyonu veya file yırtılması garanti kapsamındadır. Arıza bildirimi WhatsApp üzerinden saniyeler içinde yapılır.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>
      </svg>
    ),
  },
]

export default function Process() {
  return (
    <section id="surec" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="tag-badge mb-4 inline-block">Çalışma Biçimimiz</span>
          <h2 className="font-extrabold text-slate-700 mb-5" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Siparişten Montaja{' '}
            <span className="gradient-text">Altı Adım</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Müşteriyle ilk temas kurulduğu andan montaj tamamlandığı ana kadar her adım belgelenmiş bir süreç içinde yürür.
            Sizi arayıp sormak zorunda bırakmayız; sistem sizi bilgilendirir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative bg-white rounded-2xl p-7 border border-green-100 shadow-card card-hover group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-white transition-all duration-300 group-hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #83bd81, #5a9a58)' }}
                >
                  {step.icon}
                </div>
                <span
                  className="text-5xl font-extrabold leading-none"
                  style={{ color: '#e8f5e8', letterSpacing: '-0.04em' }}
                >
                  {step.num}
                </span>
              </div>
              <h3 className="font-bold text-slate-700 text-lg mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #404e5e 0%, #2d3848 100%)' }}>
          <div className="p-8 lg:p-12 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-white font-extrabold text-2xl lg:text-3xl mb-4">
                <a href="/" className="text-white hover:text-green-300 transition-colors" style={{ textDecoration: 'none' }}>
                  Akordiyon sineklik
                </a>{' '}
                sipariş vermek bu kadar basit.
              </h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                Telefon ya da WhatsApp ile ölçülerinizi iletin. Fiyat teklifini birkaç dakika içinde alırsınız.
                Onay verdiğinizde üretim başlar — siz sadece montaj gününü beklersiniz.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/905403363873?text=Merhaba%2C%20sipari%C5%9F%20vermek%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp'tan Başlayın
                </a>
                <a href="tel:+905403363873" className="inline-flex items-center gap-2 text-white font-semibold border border-white/30 px-5 py-3 rounded-full hover:bg-white/10 transition-all text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .92h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  0540 336 3873
                </a>
              </div>
            </div>
            <div className="hidden lg:grid grid-cols-3 gap-4">
              {[
                { val: '5-8', unit: 'İş Günü', label: 'Ortalama üretim süresi' },
                { val: '4-10', unit: 'Gün', label: "Avrupa'ya teslimat" },
                { val: '2 Yıl', unit: 'Garanti', label: 'Tüm ürünlerde' },
              ].map((item, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-center border border-white/20">
                  <div className="text-2xl font-extrabold text-white">{item.val}</div>
                  <div className="text-green-300 font-semibold text-sm mt-0.5">{item.unit}</div>
                  <div className="text-slate-400 text-xs mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
