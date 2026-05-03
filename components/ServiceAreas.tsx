const trRegions = [
  {
    region: 'Marmara Bölgesi',
    cities: ['İstanbul', 'Bursa', 'Kocaeli', 'Sakarya', 'Tekirdağ', 'Balıkesir', 'Çanakkale', 'Edirne', 'Kırklareli', 'Yalova', 'Bilecik'],
    desc: 'En yoğun talep bölgemiz. Gebze fabrikamıza yakınlığı nedeniyle en hızlı teslimat buradan yapılır.',
    delivery: '1-2 Gün',
  },
  {
    region: 'Ege Bölgesi',
    cities: ['İzmir', 'Manisa', 'Aydın', 'Muğla', 'Denizli', 'Uşak', 'Afyonkarahisar', 'Kütahya'],
    desc: 'Ege ikliminde böcek yoğunluğu yüksek. Sineklik ve plise sistemlere talep güçlü.',
    delivery: '2-3 Gün',
  },
  {
    region: 'Akdeniz Bölgesi',
    cities: ['Antalya', 'Mersin', 'Adana', 'Hatay', 'Osmaniye', 'İçel', 'Burdur', 'Isparta', 'Kahramanmaraş'],
    desc: 'Akdeniz ikliminin getirdiği yoğun haşere problemi; sineklik ve zip perde ürünlerimiz bu bölgede öne çıkıyor.',
    delivery: '2-4 Gün',
  },
  {
    region: 'İç Anadolu Bölgesi',
    cities: ['Ankara', 'Konya', 'Kayseri', 'Sivas', 'Yozgat', 'Nevşehir', 'Aksaray', 'Niğde', 'Karaman', 'Kırıkkale', 'Kırşehir', 'Çankırı', 'Eskişehir'],
    desc: 'Karasal iklim, kış honeycomb perde talebini artırıyor. Her ürün kategorisinde güçlü satış.',
    delivery: '2-3 Gün',
  },
  {
    region: 'Karadeniz Bölgesi',
    cities: ['Trabzon', 'Samsun', 'Ordu', 'Rize', 'Giresun', 'Artvin', 'Gümüşhane', 'Bayburt', 'Zonguldak', 'Karabük', 'Bartın', 'Kastamonu', 'Sinop', 'Amasya', 'Tokat', 'Çorum', 'Bolu', 'Düzce'],
    desc: 'Nemli iklim alüminyum profil için avantajlı; paslanma riski yoktur.',
    delivery: '3-4 Gün',
  },
  {
    region: 'Doğu & Güneydoğu Anadolu',
    cities: ['Diyarbakır', 'Gaziantep', 'Şanlıurfa', 'Malatya', 'Elazığ', 'Erzurum', 'Van', 'Mardin', 'Batman', 'Siirt', 'Adıyaman', 'Kilis'],
    desc: 'Güneydoğu\'da yaz sıcaklıkları sinekliği zorunlu kılıyor. Bölgeye özel hızlı kargo seçenekleri mevcuttur.',
    delivery: '3-5 Gün',
  },
]

const europeCountries = [
  'Almanya', 'Fransa', 'İtalya', 'İspanya', 'Hollanda', 'Belçika', 'Avusturya', 'İsviçre',
  'Polonya', 'Çek Cumhuriyeti', 'Macaristan', 'Romanya', 'Bulgaristan', 'Yunanistan', 'Portekiz',
  'İsveç', 'Norveç', 'Danimarka', 'Finlandiya', 'İrlanda', 'Hırvatistan', 'Slovenya', 'Slovakya',
  'KKTC', 'Kıbrıs', 'Malta', 'Lüksemburg', 'Liechtenstein', 'İngiltere', 'İskoçya',
]

export default function ServiceAreas() {
  return (
    <section id="bolgeler" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="tag-badge mb-4 inline-block">Hizmet Coğrafyası</span>
          <h2 className="font-extrabold text-slate-700 mb-5" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            <a href="/" className="internal-link" style={{ color: 'inherit', textDecoration: 'none' }}>Sineklik</a> ve Perde{' '}
            <span className="gradient-text">Her Yerde Kapınıza</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Türkiye'nin 81 ilinin tamamına ve Avrupa'nın 30'dan fazla ülkesine teslimat yapıyoruz.
            Adresi olan her yere ürün götürürüz; montaj Türkiye sınırları içinde dahildir.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="font-extrabold text-slate-700 text-xl mb-8 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: '#83bd81' }}>TR</span>
            Türkiye — 81 İl, Bölgesel Teslimat
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trRegions.map((region, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-green-100 shadow-card card-hover">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-bold text-slate-700 text-base">{region.region}</h4>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full flex-shrink-0 ml-2">{region.delivery}</span>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{region.desc}</p>
                <div className="flex flex-wrap">
                  {region.cities.map((city) => (
                    <span key={city} className="area-chip">{city}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-green-100 shadow-card p-8 lg:p-12 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: '#404e5e' }}>EU</span>
            <div>
              <h3 className="font-extrabold text-slate-700 text-xl">Avrupa — 4-10 İş Günü Teslimat</h3>
              <p className="text-slate-400 text-sm">Demonte paketleme, uluslararası kargo</p>
            </div>
          </div>
          <p className="text-slate-500 leading-relaxed mb-6">
            Avrupa'nın tüm ülkelerine <strong>DDP (Gümrük Dahil)</strong> seçeneğiyle gönderi yapılır.
            Ürünler fabrikada demonte hâle getirilir; müşteri mahallinde vidası ve kılavuzuyla birlikte kolayca monte eder.
            Avrupa'da yaşayan Türk vatandaşları başta olmak üzere yerel müşteriler de sipariş verebilir.
          </p>
          <div className="flex flex-wrap">
            {europeCountries.map((country) => (
              <span key={country} className="europe-chip">{country}</span>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-50 rounded-2xl p-5 text-center border border-slate-100">
              <div className="text-2xl font-extrabold text-slate-700">4-10</div>
              <div className="text-slate-500 text-sm mt-1">İş günü ortalama</div>
            </div>
            <div className="bg-green-50 rounded-2xl p-5 text-center border border-green-100">
              <div className="text-2xl font-extrabold gradient-text">DDP</div>
              <div className="text-slate-500 text-sm mt-1">Gümrük dahil seçenek</div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-5 text-center border border-slate-100">
              <div className="text-2xl font-extrabold text-slate-700">30+</div>
              <div className="text-slate-500 text-sm mt-1">Avrupa ülkesi</div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden border border-green-200" style={{ background: 'linear-gradient(135deg, #f2faf2, #e8f5e8)' }}>
          <div className="p-8 lg:p-12 text-center">
            <h3 className="font-extrabold text-slate-700 text-2xl mb-4">
              Bölgenizde mi Teslimat Yapılıyor?
            </h3>
            <p className="text-slate-500 max-w-lg mx-auto mb-6">
              İl veya ülkenizde hizmet durumunu öğrenmek için WhatsApp üzerinden yazın.
              Adresinize teslimat süresi ve şartları dakikalar içinde bildirilir.
            </p>
            <a
              href="https://wa.me/905403363873?text=Merhaba%2C%20bölgemde%20teslimat%20yapılıyor%20mu%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex"
            >
              Teslimat Sorgula
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
