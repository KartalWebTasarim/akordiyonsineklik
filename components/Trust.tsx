'use client'

const reviews = [
  {
    name: 'Mehmet Yıldız',
    location: 'İstanbul, Kadıköy',
    rating: 5,
    text: 'Üç ayrı balkon için akordiyon sineklik yaptırdım. Ölçüm hatasız, montaj dakik. Ürünün kalitesi gerçekten sağlam; profiller titremeden çalışıyor.',
    product: 'Plise Sineklik',
    date: 'Nisan 2025',
  },
  {
    name: 'Ayşe Kara',
    location: 'İzmir, Bornova',
    rating: 5,
    text: 'Farklı bir firmada yaptırdığım sineklik bir yılda bozuldu. Fenetre Systems\'in ürünü iki yıldır kusursuz. WhatsApp\'tan destek almak çok pratik.',
    product: 'Sineklik',
    date: 'Mart 2025',
  },
  {
    name: 'Can Demir',
    location: 'Ankara, Çankaya',
    rating: 5,
    text: 'Zip perde ve plise sineklik kombinasyonu yaptırdım. Teras artık tamamen kapalı bir alan gibi. Montajcı iki saatte her şeyi tamamladı.',
    product: 'Zip Perde & Plise Sineklik',
    date: 'Şubat 2025',
  },
  {
    name: 'Selin Öztürk',
    location: 'Bursa',
    rating: 5,
    text: 'Honeycomb perdeyi yazın test ettim; odada gerçekten sıcaklık farkı hissediyorum. Fiyat-kalite dengesi mükemmel. Kesinlikle tavsiye ederim.',
    product: 'Honeycomb Perde',
    date: 'Temmuz 2024',
  },
  {
    name: 'Ali Çelik',
    location: 'Antalya',
    rating: 5,
    text: 'Kıyı bölgesinde yaşıyoruz. Sinekler gerçek bir sorundu. Plise sineklik hem estetik hem işlevsel. İki yıldır tek bir sorun çıkmadı.',
    product: 'Plise Sineklik',
    date: 'Haziran 2024',
  },
  {
    name: 'Klaus Wagner',
    location: 'Almanya, Münih',
    rating: 5,
    text: 'Ordered from Germany. Delivery in 7 days, packaging perfect. The quality is comparable to premium German brands but more affordable.',
    product: 'Plise Sineklik',
    date: 'Ocak 2025',
  },
]

const certBadges = [
  { label: 'CE Sertifikası', sub: 'Avrupa Uygunluk' },
  { label: 'ISO 9001', sub: 'Kalite Yönetim' },
  { label: 'TS EN 13659', sub: 'Dış Güneşlik Standardı' },
  { label: 'ROHS Uyumlu', sub: 'Çevre Direktifi' },
  { label: '2 Yıl Garanti', sub: 'Üretim Güvencesi' },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Trust() {
  return (
    <section id="guven" className="py-24 lg:py-32" style={{ background: '#f7faf7' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="tag-badge mb-4 inline-block">Müşteri Deneyimleri</span>
          <h2 className="font-extrabold text-slate-700 mb-5" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            50.000+ Müşterinin{' '}
            <span className="gradient-text">Güvendiği Marka</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Türkiye ve Avrupa genelinde gerçek müşterilerden gerçek değerlendirmeler.
            Her yorum doğrulanmış sipariş sahibine aittir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reviews.map((review, i) => (
            <article key={i} className="trust-card relative">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="font-bold text-slate-700 text-sm">{review.name}</div>
                  <div className="text-slate-400 text-xs mt-0.5">{review.location}</div>
                </div>
                <StarRating count={review.rating} />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4 italic">&ldquo;{review.text}&rdquo;</p>
              <div className="flex items-center justify-between text-xs">
                <span className="bg-green-100 text-green-700 font-semibold px-2.5 py-1 rounded-full">{review.product}</span>
                <span className="text-slate-400">{review.date}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-green-100 shadow-card p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="font-extrabold text-slate-700 text-xl mb-2">Sertifika & Standartlar</h3>
            <p className="text-slate-500 text-sm">Ürünlerimiz uluslararası standartlara tam uyum sağlar.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {certBadges.map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-1 px-6 py-4 rounded-2xl border border-green-100 bg-green-50 min-w-[120px]">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#83bd81' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <div className="font-bold text-slate-700 text-sm text-center">{badge.label}</div>
                <div className="text-slate-400 text-xs text-center">{badge.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { val: '4.9/5', label: 'Ortalama Değerlendirme', sub: '12.000+ yorum' },
            { val: '%98', label: 'Zamanında Teslimat', sub: 'Son 12 ay verisi' },
            { val: '%0.3', label: 'İade Oranı', sub: 'Sektör ort. %3.2' },
            { val: '%97', label: 'Tavsiye Oranı', sub: 'Anket sonuçları' },
          ].map((item, i) => (
            <div key={i} className="text-center bg-white rounded-2xl p-6 border border-green-100 shadow-card">
              <div className="stat-number">{item.val}</div>
              <div className="font-semibold text-slate-700 text-sm mt-2">{item.label}</div>
              <div className="text-slate-400 text-xs mt-1">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
