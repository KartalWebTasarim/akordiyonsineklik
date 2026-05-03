'use client'

import { useEffect, useRef } from 'react'

const products = [
  {
    id: 1,
    name: 'Sineklik',
    href: '/',
    tag: 'En Çok Tercih',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect x="6" y="6" width="52" height="52" rx="6" stroke="#83bd81" strokeWidth="2.5" fill="#f2faf2"/>
        {Array.from({length:5}).map((_,i)=>(
          <line key={i} x1={6+i*13} y1="6" x2={6+i*13} y2="58" stroke="#83bd81" strokeWidth="1.5" strokeOpacity="0.6"/>
        ))}
        {Array.from({length:5}).map((_,i)=>(
          <line key={i} x1="6" y1={6+i*13} x2="58" y2={6+i*13} stroke="#83bd81" strokeWidth="1.5" strokeOpacity="0.6"/>
        ))}
      </svg>
    ),
    desc: 'Sabit alüminyum çerçeveli, fiberglas fileli klasik model. Her pencere ölçüsüne uyarlanır. Yıllarca sağlam kalır, profil bükülmez.',
    features: ['Alüminyum profil çerçeve', 'Fiberglas file', 'Her ölçüye özel', 'Kolay söküp takma'],
  },
  {
    id: 2,
    name: 'Plise Sineklik',
    href: '/',
    tag: 'Premium',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect x="6" y="6" width="52" height="52" rx="6" fill="#f2faf2" stroke="#83bd81" strokeWidth="2.5"/>
        {Array.from({length:8}).map((_,i)=>(
          <line key={i} x1={10+i*7} y1="10" x2={i%2===0?10+i*7:13+i*7} y2="54" stroke="#83bd81" strokeWidth={i%2===0?"2":"1"} strokeOpacity={i%2===0?"0.8":"0.4"}/>
        ))}
      </svg>
    ),
    desc: 'Katlanır mekanizmalı, akordiyon hareketli modern tasarım. Kullanılmadığında minimum yer kaplar. Balkon ve büyük açıklıklar için ideal.',
    features: ['Katlanır akordion mekanizma', 'UV dayanımlı file', 'Çift kanatlı seçenek', 'Yatay & dikey kurulum'],
  },
  {
    id: 3,
    name: 'Plise Perde',
    href: '/',
    tag: 'Tasarım',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect x="6" y="6" width="52" height="52" rx="6" fill="#f2faf2" stroke="#404e5e" strokeWidth="2.5"/>
        {Array.from({length:6}).map((_,i)=>(
          <path key={i} d={`M${10+i*9} 10 Q${14+i*9} 32 ${10+i*9} 54`} stroke="#404e5e" strokeWidth="1.5" fill="none" strokeOpacity="0.5"/>
        ))}
        <line x1="6" y1="10" x2="58" y2="10" stroke="#404e5e" strokeWidth="2"/>
        <line x1="6" y1="54" x2="58" y2="54" stroke="#404e5e" strokeWidth="2"/>
      </svg>
    ),
    desc: 'Işığı yumuşatır, görünümü rafine eder. Pileli kumaş yapısı hem fonksiyonel hem estetiktir. Ofis ve konut projelerinde yoğun tercih görür.',
    features: ['Geniş renk & kumaş seçeneği', 'Işık geçirgenliği ayarlanabilir', 'Çerçeveli montaj', 'Kolay temizlik'],
  },
  {
    id: 4,
    name: 'Jaluzi Perde',
    href: '/',
    tag: 'Kontrol',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect x="6" y="6" width="52" height="52" rx="6" fill="#f2faf2" stroke="#83bd81" strokeWidth="2.5"/>
        {Array.from({length:8}).map((_,i)=>(
          <rect key={i} x="10" y={10+i*6} width="44" height="4" rx="2" fill="#83bd81" fillOpacity="0.5" stroke="#83bd81" strokeWidth="0.5"/>
        ))}
      </svg>
    ),
    desc: 'Lameller milimetrik açıyla döner; güneş ışığını keskin biçimde kontrol edersiniz. Alüminyum lamel seçenekleri pas tutmaz, rengi solar.',
    features: ['Alüminyum lamel', 'Açı kontrollü ışık yönetimi', 'Isıya & neme dayanıklı', 'Motor seçeneği'],
  },
  {
    id: 5,
    name: 'Düet Perde',
    href: '/',
    tag: 'Kombine',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect x="6" y="6" width="52" height="52" rx="6" fill="#f2faf2" stroke="#404e5e" strokeWidth="2.5"/>
        {Array.from({length:5}).map((_,i)=>(
          <rect key={i} x="10" y={10+i*9} width="44" height="5" rx="2.5" fill="#404e5e" fillOpacity="0.35"/>
        ))}
        {Array.from({length:4}).map((_,i)=>(
          <rect key={i} x="10" y={14+i*9} width="44" height="4" rx="2" fill="#83bd81" fillOpacity="0.5"/>
        ))}
      </svg>
    ),
    desc: 'Opak ve şeffaf bant katmanları dönüşümlü sıralanır. Gün boyu ışık yoğunluğunu hassas biçimde ayarlarsınız. İki perde, tek çözüm.',
    features: ['Çift katman doku yapısı', 'Kör nokta bırakmayan filtreleme', 'Zincir & Elektrik mekanizma', 'Modern görünüm'],
  },
  {
    id: 6,
    name: 'Honeycomb Perde',
    href: '/',
    tag: 'Yalıtım',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect x="6" y="6" width="52" height="52" rx="6" fill="#f2faf2" stroke="#83bd81" strokeWidth="2.5"/>
        {[{x:14,y:18},{x:28,y:18},{x:42,y:18},{x:21,y:30},{x:35,y:30},{x:14,y:42},{x:28,y:42},{x:42,y:42}].map((pos,i)=>(
          <path key={i} d={`M${pos.x} ${pos.y-6} L${pos.x+6} ${pos.y-3} L${pos.x+6} ${pos.y+3} L${pos.x} ${pos.y+6} L${pos.x-6} ${pos.y+3} L${pos.x-6} ${pos.y-3} Z`} fill="#83bd81" fillOpacity="0.3" stroke="#83bd81" strokeWidth="1"/>
        ))}
      </svg>
    ),
    desc: 'Petek hücreli yapısı hava kanalları oluşturur. Kış ısı kaybını azaltır; yaz aşırı ısınmayı önler. Ses yalıtımına da katkı sağlar.',
    features: ['Hava yalıtım kanalı', 'Isı & ses yalıtımı', 'Tek & çift katman', 'Blackout seçeneği'],
  },
  {
    id: 7,
    name: 'Zip Perde',
    href: '/',
    tag: 'Rüzgar Geçirmez',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect x="6" y="6" width="52" height="52" rx="6" fill="#f2faf2" stroke="#404e5e" strokeWidth="2.5"/>
        <line x1="6" y1="6" x2="6" y2="58" stroke="#404e5e" strokeWidth="4"/>
        <line x1="58" y1="6" x2="58" y2="58" stroke="#404e5e" strokeWidth="4"/>
        {Array.from({length:6}).map((_,i)=>(
          <line key={i} x1="10" y1={14+i*8} x2="54" y2={14+i*8} stroke="#404e5e" strokeWidth="1" strokeOpacity="0.3"/>
        ))}
        <circle cx="32" cy="32" r="5" fill="#83bd81" fillOpacity="0.6"/>
      </svg>
    ),
    desc: 'Fermuar kanalları kumaşı profilden ayırmaz; rüzgar ve böcekler geçemez. Pergola, teras ve cephe kapatma projelerinde tercih edilen sistem.',
    features: ['Fermuar kılavuz sistemi', 'Yüksek rüzgar direnci', 'Motorlu seçenek', 'UV dayanımlı kumaş'],
  },
]

export default function Products() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-card').forEach((card, i) => {
              setTimeout(() => {
                ;(card as HTMLElement).style.opacity = '1'
                ;(card as HTMLElement).style.transform = 'translateY(0)'
              }, i * 80)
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
    <section id="urunler" ref={sectionRef} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="tag-badge mb-4 inline-block">Ürün Portföyümüz</span>
          <h2 className="font-extrabold text-slate-700 mb-5" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Her Mekân İçin{' '}
            <span className="gradient-text">Doğru Sistem</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Küçük bir oda penceresinden geniş bir teras açıklığına kadar yedi farklı ürün grubu, Fenetre Systems çatısı altında üretilir.
            Her biri ölçüye özel kesilir; kör nokta bırakmadan montaja hazır gelir.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <article
              key={product.id}
              className="product-card reveal-card p-6"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className="flex items-start justify-between mb-5">
                {product.icon}
                <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white flex-shrink-0 ml-2" style={{ background: '#83bd81' }}>
                  {product.tag}
                </span>
              </div>
              <h3 className="font-bold text-slate-700 text-lg mb-2">
                <a href={product.href} className="internal-link">
                  {product.name}
                </a>
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{product.desc}</p>
              <ul className="space-y-1.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#d4edda' }}>
                      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2 2 4-4" stroke="#5a9a58" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20fiyat%20teklifi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center gap-1.5 text-sm font-semibold transition-colors"
                style={{ color: '#83bd81' }}
              >
                Teklif Al
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 text-base mb-2">
            <a href="/" className="internal-link">Sineklik sistemleri</a> ve{' '}
            <a href="/" className="internal-link">perde çözümleri</a> hakkında teknik danışmanlık için bizi arayın.
          </p>
          <a href="tel:+905403363873" className="btn-outline mt-4 inline-flex">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .92h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            0540 336 3873 — Teknik Danışma
          </a>
        </div>
      </div>
    </section>
  )
}
