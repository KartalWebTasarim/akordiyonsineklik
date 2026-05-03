const materials = [
  {
    name: 'Alüminyum Profil',
    grade: '6063-T5',
    desc: 'Havacılık sanayisinde de kullanılan 6063-T5 alaşım, ince cidarlı ama yüksek mukavemetlidir. Pas tutmaz, ısı değişimlerinde bükmez. Yüzey elektrostatik toz boya veya eloksal kaplama ile korunur.',
    score: 98,
    specs: [
      ['Alaşım', '6063-T5'],
      ['Yüzey', 'Elektrostatik Toz Boya / Eloksal'],
      ['Renk Seçeneği', '12+ RAL renk'],
      ['Korozyon Direnci', 'Tuz spreyi: 1000+ saat'],
    ],
  },
  {
    name: 'Fiberglas File',
    grade: '18x16 Mesh',
    desc: '18x16 göz aralığıyla en yaygın böceklere karşı tam koruma sağlar. Fiberglas elyaf, UV ışığa ve nem değişimlerine dirençlidir. Kendi ağırlığıyla sarkamaz; gergin duruşunu yıllarca korur.',
    score: 96,
    specs: [
      ['Göz Aralığı', '18x16 mesh/inç'],
      ['Malzeme', 'Fiberglas elyaf + PVC kaplama'],
      ['UV Direnci', 'En az 5 yıl sertifikalı'],
      ['Görünüm', 'Şeffaf gri / siyah / beyaz'],
    ],
  },
  {
    name: 'Mekanizma & Raylı Sistem',
    grade: 'CNC İşlenmiş',
    desc: 'Kayar raylar CNC frezeyle işlenir. Tolerans payı 0.2 mm altında tutulur; bu sayede file çalışırken kılavuz profili ısırmaz. Rulmanlar çelik bilyeli; 20.000 açma-kapama testini geçmiştir.',
    score: 95,
    specs: [
      ['Raylı Sistem', 'CNC işlenmiş alüminyum'],
      ['Rulman', 'Çelik bilyeli, paslanmaz'],
      ['Dayanım Testi', '20.000 açma-kapama'],
      ['Tolerans', '±0.2 mm'],
    ],
  },
]

const qualitySteps = [
  { step: 'Hammadde Girişi', desc: 'Her alüminyum profil partisi spektrometre analiziyle kontrol edilir.' },
  { step: 'Boyut Uygunluğu', desc: 'Kesim sonrası her profil dijital kumpas ölçümüne tabi tutulur.' },
  { step: 'Yüzey Kalitesi', desc: 'Boya kaplama sertliği ve yapışma testi; düşme ve çizik direnci ölçülür.' },
  { step: 'Mekanizma Testi', desc: '100 açma-kapama döngüsü; kayma kuvveti ve kapanma hassasiyeti kaydedilir.' },
  { step: 'Paket Kontrol', desc: 'Sevk öncesi son muayene; eksik parça ve kutu hasarı kontrolü.' },
]

export default function Quality() {
  return (
    <section id="kalite" className="py-24 lg:py-32" style={{ background: 'linear-gradient(160deg, #f7faf7 0%, #f0f7ef 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="tag-badge mb-4 inline-block">Malzeme & Üretim</span>
          <h2 className="font-extrabold text-slate-700 mb-5" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            <a href="/" className="internal-link" style={{ color: 'inherit', textDecoration: 'none' }}>Plise sineklik</a>{' '}
            ve tüm ürünlerimizde{' '}
            <span className="gradient-text">sıfır taviz kalite</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Ucuz hammadde, kısa vadede kâr; uzun vadede itibar kaybıdır. Fenetre Systems her ürününde
            havacılık kalitesi alüminyum ve sertifikalı file kullanır.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {materials.map((mat, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 border border-green-100 shadow-card card-hover">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-slate-700 text-lg">{mat.name}</h3>
                  <span className="text-xs font-semibold text-green-600">{mat.grade}</span>
                </div>
                <span className="text-2xl font-extrabold gradient-text">{mat.score}</span>
              </div>

              <div className="quality-bar mb-5">
                <div className="quality-bar-fill" style={{ width: `${mat.score}%` }} />
              </div>

              <p className="text-slate-500 text-sm leading-relaxed mb-5">{mat.desc}</p>

              <table className="faq-table text-xs w-full">
                <thead>
                  <tr>
                    <th className="text-left">Parametre</th>
                    <th className="text-left">Değer</th>
                  </tr>
                </thead>
                <tbody>
                  {mat.specs.map(([param, val], si) => (
                    <tr key={si}>
                      <td className="font-medium">{param}</td>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-green-100 shadow-card p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="font-extrabold text-slate-700 text-2xl mb-2">Kalite Kontrol Zinciri</h3>
            <p className="text-slate-500 text-sm max-w-lg mx-auto">
              Her sipariş, fabrikadan çıkmadan beş ayrı kontrol noktasından geçer. Hata tespit edilirse ürün yeniden üretilir; müşteri bildirimde beklenmez.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {qualitySteps.map((step, i) => (
              <li key={i} className="flex flex-col items-center text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-3 flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #83bd81, #5a9a58)' }}
                >
                  {i + 1}
                </div>
                <div className="font-semibold text-slate-700 text-sm mb-1">{step.step}</div>
                <div className="text-slate-400 text-xs">{step.desc}</div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 rounded-3xl overflow-hidden border border-green-200 p-8 lg:p-12" style={{ background: 'linear-gradient(135deg, #e8f5e8, #f2faf2)' }}>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-extrabold text-slate-700 text-2xl mb-4">
                <a href="/" className="internal-link" style={{ color: 'inherit', textDecoration: 'none' }}>Düet perde</a> ve{' '}
                <a href="/" className="internal-link" style={{ color: 'inherit', textDecoration: 'none' }}>jaluzi perde</a>{' '}
                modellerinde de aynı malzeme kalitesi
              </h3>
              <p className="text-slate-500 leading-relaxed mb-4">
                Perde ürünleri için tercih edilen kumaşlar, renk haslığı ve ışık geçirgenlik testlerine tabidir.
                EN 13501-1 yangın sınıflandırması başvurusu yapılmış seçenekler mevcuttur.
              </p>
              <ul className="space-y-2">
                {[
                  'Renk haslığı: EN ISO 105-B02 sertifikalı',
                  'Işık geçirgenlik ölçümü: Spectrophotometer',
                  'Kumaş dayanım: 5 yıl UV test sertifikası',
                  'Mekanizma: TSE belgeli bileşenler',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#83bd81' }}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Test Sayısı', val: '12+', sub: 'Her ürün partisinde' },
                { label: 'Sertifika', val: 'CE & TSE', sub: 'Uluslararası standart' },
                { label: 'Garanti', val: '2 Yıl', sub: 'Fabrika güvencesi' },
                { label: 'İade Oranı', val: '%0.3', sub: 'Sektör ort. %3.2' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 text-center border border-green-100 shadow-card">
                  <div className="font-extrabold text-slate-700 text-xl">{item.val}</div>
                  <div className="font-semibold text-slate-600 text-xs mt-1">{item.label}</div>
                  <div className="text-slate-400 text-xs">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
