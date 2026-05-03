'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.hero-animate').forEach((child, i) => {
            setTimeout(() => {
              ;(child as HTMLElement).style.opacity = '1'
              ;(child as HTMLElement).style.transform = 'translateY(0)'
            }, i * 120)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(150deg, #f7faf7 0%, #e8f5e8 45%, #f0f7f0 100%)' }}
      aria-label="Ana başlık bölümü"
    >
      <div className="absolute inset-0 mesh-bg opacity-60 pointer-events-none" />

      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top right, #83bd81 0%, transparent 70%)',
        }}
      />

      <div className="absolute top-20 right-8 w-64 h-64 pointer-events-none hidden lg:block" style={{ animation: 'float 7s ease-in-out infinite' }}>
        <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-20">
          {Array.from({ length: 9 }).map((_, row) =>
            Array.from({ length: 9 }).map((_, col) => (
              <rect
                key={`${row}-${col}`}
                x={col * 28 + 2}
                y={row * 28 + 2}
                width={22}
                height={22}
                rx={3}
                fill="#83bd81"
                fillOpacity={0.6}
              />
            ))
          )}
        </svg>
      </div>

      <div className="absolute bottom-16 left-8 w-40 h-40 pointer-events-none hidden lg:block" style={{ animation: 'float 9s ease-in-out infinite reverse' }}>
        <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-15">
          <circle cx="80" cy="80" r="70" stroke="#404e5e" strokeWidth="2" strokeDasharray="8 6" />
          <circle cx="80" cy="80" r="50" stroke="#83bd81" strokeWidth="1.5" strokeDasharray="6 5" />
          <circle cx="80" cy="80" r="30" stroke="#404e5e" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-28 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <div className="hero-animate" style={{ opacity: 0, transform: 'translateY(28px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
              <span className="tag-badge">Fenetre Systems — Türkiye Üretimi</span>
            </div>

            <div className="hero-animate space-y-4" style={{ opacity: 0, transform: 'translateY(28px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
              <h1 className="font-extrabold text-slate-700 leading-tight" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4rem)' }}>
                <a href="/" className="hover:opacity-80 transition-opacity" style={{ textDecoration: 'none', color: 'inherit' }}>
                  Akordiyon Sineklik
                </a>
                <br />
                <span className="gradient-text">Havanızı Özgürleştirin.</span>
              </h1>
              <p className="text-lg text-slate-500 leading-relaxed max-w-xl">
                Böcekler dışarıda kalır; temiz hava, rahat bir yaşam içeride.{' '}
                <strong><a href="/" className="internal-link">Sineklik firmaları</a></strong> arasında farklı bir duruş sergileyen Fenetre Systems,
                her pencere ve kapıya özel üretim yapar.
              </p>
            </div>

            <div className="hero-animate flex flex-wrap gap-4" style={{ opacity: 0, transform: 'translateY(28px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20akordiyon%20sineklik%20fiyat%20teklifi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base px-7 py-4"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Ücretsiz Fiyat Al
              </a>
              <a href="#urunler" className="btn-outline text-base px-7 py-4">
                Ürünleri İncele
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>

            <div className="hero-animate flex flex-wrap gap-3" style={{ opacity: 0, transform: 'translateY(28px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
              {[
                { icon: '✓', text: 'Montaj Dahil' },
                { icon: '✓', text: 'Türkiye Geneli Teslimat' },
                { icon: '✓', text: "Avrupa'ya 4-10 Gün" },
                { icon: '✓', text: 'Ölçüye Özel Üretim' },
              ].map((item) => (
                <span key={item.text} className="flex items-center gap-1.5 text-sm font-medium text-slate-500">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: '#83bd81' }}>
                    {item.icon}
                  </span>
                  {item.text}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-animate relative hidden lg:flex items-center justify-center" style={{ opacity: 0, transform: 'translateY(28px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
            <div className="relative w-full max-w-lg">
              <div
                className="absolute -inset-8 rounded-3xl opacity-30"
                style={{ background: 'radial-gradient(ellipse, #83bd81 0%, transparent 70%)' }}
              />
              <div className="relative bg-white rounded-3xl shadow-[0_24px_80px_rgba(64,78,94,0.14)] p-6 border border-green-100">
                <div className="mb-4 flex items-center justify-between">
                  <span className="tag-badge text-xs">Akordiyon Sineklik Sistemi</span>
                  <span className="text-xs font-semibold text-green-400 bg-green-50 px-2.5 py-1 rounded-full">Stokta ✓</span>
                </div>

                <div
                  className="relative rounded-2xl overflow-hidden"
                  style={{ height: '280px', background: 'linear-gradient(135deg, #f2faf2 0%, #e0f0df 100%)' }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full p-6">
                      <rect x="20" y="20" width="280" height="240" rx="12" fill="white" fillOpacity="0.7" stroke="#83bd81" strokeWidth="2"/>
                      {Array.from({ length: 7 }).map((_, i) => (
                        <g key={i}>
                          <line x1={40 + i * 36} y1="20" x2={40 + i * 36} y2="260" stroke="#83bd81" strokeWidth={i % 2 === 0 ? "2.5" : "1"} strokeOpacity={i % 2 === 0 ? "0.8" : "0.35"} />
                          {i % 2 === 0 && (
                            <path d={`M${36 + i * 36} 30 Q${40 + i * 36} 50 ${36 + i * 36} 70 Q${40 + i * 36} 90 ${36 + i * 36} 110 Q${40 + i * 36} 130 ${36 + i * 36} 150 Q${40 + i * 36} 170 ${36 + i * 36} 190 Q${40 + i * 36} 210 ${36 + i * 36} 250`}
                              stroke="#83bd81" strokeWidth="1" fill="none" strokeOpacity="0.4"/>
                          )}
                        </g>
                      ))}
                      {Array.from({ length: 6 }).map((_, i) => (
                        <line key={i} x1="20" y1={40 + i * 36} x2="300" y2={40 + i * 36} stroke="#83bd81" strokeWidth="1" strokeOpacity="0.25"/>
                      ))}
                      <rect x="20" y="20" width="280" height="16" rx="0" ry="0" fill="#404e5e" opacity="0.08"/>
                      <rect x="20" y="244" width="280" height="16" rx="0" ry="0" fill="#404e5e" opacity="0.08"/>
                      <rect x="20" y="20" width="16" height="240" rx="0" ry="0" fill="#404e5e" opacity="0.08"/>
                      <rect x="284" y="20" width="16" height="240" rx="0" ry="0" fill="#404e5e" opacity="0.08"/>
                      <rect x="152" y="20" width="16" height="240" rx="0" ry="0" fill="#83bd81" opacity="0.5"/>
                      <text x="160" y="148" textAnchor="middle" fill="#5a9a58" fontSize="11" fontWeight="700" opacity="0.7">Açık</text>
                    </svg>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { val: '7+', label: 'Ürün' },
                    { val: '81', label: 'İl' },
                    { val: '30+', label: 'Avrupa Ülkesi' },
                  ].map((s) => (
                    <div key={s.label} className="text-center bg-green-50 rounded-xl py-3">
                      <div className="font-extrabold text-slate-700 text-lg leading-none">{s.val}</div>
                      <div className="text-xs text-slate-400 font-medium mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-green-200/50">
          <p className="text-xs text-slate-400 font-medium text-center mb-6 uppercase tracking-widest">Ürün Ailemiz</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'Sineklik', href: '/' },
              { label: 'Plise Sineklik', href: '/' },
              { label: 'Plise Perde', href: '/' },
              { label: 'Jaluzi Perde', href: '/' },
              { label: 'Düet Perde', href: '/' },
              { label: 'Honeycomb Perde', href: '/' },
              { label: 'Zip Perde', href: '/' },
            ].map((p) => (
              <a
                key={p.label}
                href={p.href}
                className="px-4 py-2 text-sm font-semibold text-slate-500 bg-white border border-green-200 rounded-full hover:border-green-400 hover:text-slate-700 hover:shadow-sm transition-all"
              >
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-slate-400 font-medium">Keşfet</span>
        <div className="w-5 h-8 border-2 border-slate-300 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-slate-400 rounded-full" style={{ animation: 'float 1.5s ease-in-out infinite' }} />
        </div>
      </div>
    </section>
  )
}
