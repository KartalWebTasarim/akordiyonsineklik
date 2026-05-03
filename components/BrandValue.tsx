'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 12, suffix: '+', label: 'Yıllık Deneyim', desc: 'Sineklik ve perde üretiminde' },
  { value: 81, suffix: '', label: "Türkiye'nin Tüm İlleri", desc: 'Adrese teslim & montaj' },
  { value: 30, suffix: '+', label: 'Avrupa Ülkesi', desc: '4-10 gün içinde teslimat' },
  { value: 50000, suffix: '+', label: 'Mutlu Müşteri', desc: 'Türkiye ve Avrupa geneli' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="stat-number">
      {count.toLocaleString('tr-TR')}{suffix}
    </span>
  )
}

const values = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Türkiye Üretimi Kalite',
    desc: 'Gebze fabrikasında CNC kesim ve özel kalıplarla üretilen profiller, Avrupa standartlarını karşılar. Her parti çıkışında boyut ve yük testi uygulanır.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    title: 'Demonte & Güvenli Teslimat',
    desc: 'Her ürün, fabrikada parçalara ayrılır ve özel köpük panolara yerleştirilir. Transit hasar sıfıra yakındır; montajda sürpriz yoktur.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: 'Uzman Montaj Ekibi',
    desc: 'Her montajcı, ürün başlangıcında şirkete özel teknik eğitim alır. Ölçüm hatası, profil ezilmesi ve yanlış kurulum "sıfır tolerans" politikasıyla engellenir.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Hızlı Üretim Takvimi',
    desc: 'Sipariş onayından sevkiyata kadar ortalama 5-8 iş günü. Acil projeler için ekspres üretim hattı mevcuttur.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
      </svg>
    ),
    title: 'Rekabetçi Fabrika Fiyatı',
    desc: 'Üretici-satıcı aynı çatı altında. Aracı komisyonu ve lojistik kayıp olmadan nihai tüketiciye optimum fiyat yansıtılır.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Bayilik Ağı',
    desc: 'Türkiye genelinde yetki almak isteyen girişimciler için bayilik programı aktiftir. Avrupa genişlemesi için özel distribütör müzakereleri sürmektedir.',
  },
]

export default function BrandValue() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.brand-reveal').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="marka" ref={sectionRef} className="py-24 lg:py-32" style={{ background: 'linear-gradient(160deg, #f7faf7 0%, #f0f7ef 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="tag-badge mb-4 inline-block">Neden Fenetre Systems?</span>
          <h2 className="font-extrabold text-slate-700 mb-5" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            <a href="/" className="internal-link" style={{ textDecoration: 'none', color: 'inherit' }}>Sineklik firmaları</a>{' '}
            arasındaki fark,{' '}
            <span className="gradient-text">üretim kalitesinde başlar</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Türkiye'nin dört bir yanından ve Avrupa'nın otuzdan fazla ülkesinden gelen talepler,
            Gebze'deki fabrikamızda tek bir yanıt bulur: <strong>doğru ölçü, sağlam profil, hızlı montaj.</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="brand-reveal text-center bg-white rounded-2xl p-6 border border-green-100 shadow-card"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s` }}
            >
              <Counter target={stat.value} suffix={stat.suffix} />
              <div className="font-bold text-slate-700 text-sm mt-2">{stat.label}</div>
              <div className="text-slate-400 text-xs mt-1">{stat.desc}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="brand-reveal trust-card"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: '#e8f5e8' }}>
                {v.icon}
              </div>
              <h3 className="font-bold text-slate-700 text-base mb-2">{v.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-3xl border border-green-100 shadow-card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <span className="tag-badge mb-4 inline-block">Bayilik Fırsatı</span>
              <h3 className="font-extrabold text-slate-700 text-2xl mb-4">
                Bölgenizde Temsilci Olun
              </h3>
              <p className="text-slate-500 leading-relaxed mb-3">
                <strong>Türkiye'nin her şehrinde</strong> bayilik için başvurular açıktır. Stok yükümlülüğü yoktur;
                siparişler doğrudan fabrikadan karşılanır.
              </p>
              <p className="text-slate-500 leading-relaxed mb-6">
                Teknik eğitim, ölçüm kiti ve montaj desteği bayilik paketine dahildir.
                Avrupa'da distribütörlük için özel şartlar görüşülür.
              </p>
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20bayilik%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Bayilik İçin WhatsApp
              </a>
            </div>
            <div className="hidden lg:flex items-center justify-center bg-green-50 p-12">
              <div className="text-center">
                <div className="text-6xl font-extrabold gradient-text mb-3">Türkiye</div>
                <div className="text-lg text-slate-500 mb-2">81 İle Hizmet</div>
                <div className="text-slate-400 text-sm">+</div>
                <div className="text-4xl font-extrabold text-slate-600 mt-2">30+ Ülke</div>
                <div className="text-lg text-slate-500">Avrupa Geneli</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
