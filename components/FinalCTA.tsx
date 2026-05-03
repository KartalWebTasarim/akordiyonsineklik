export default function FinalCTA() {
  return (
    <section id="iletisim" className="py-24 lg:py-32" style={{ background: 'linear-gradient(150deg, #f7faf7 0%, #e8f5e8 100%)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="tag-badge mb-6 inline-block">Hemen Başlayın</span>
        <h2 className="font-extrabold text-slate-700 mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: '1.1' }}>
          <a href="/" className="internal-link" style={{ color: 'inherit', textDecoration: 'none' }}>Sineklik sistemleri</a>{' '}
          için fiyat teklifi almak{' '}
          <span className="gradient-text">çok basit.</span>
        </h2>

        <p className="text-slate-500 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Pencere ya da kapı ölçüsünü WhatsApp&apos;a gönderin — genellikle 30 dakika içinde fiyat teklifiniz hazır.
          Onay verdiğinizde üretim başlar. Montaj dahil, her şey kapınıza kadar.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20akordiyon%20sineklik%20fiyat%20teklifi%20almak%20istiyorum.%20Ölçülerimi%20ileteyim."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-lg px-8 py-4"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            WhatsApp&apos;tan Teklif Al
          </a>
          <a href="tel:+905403363873" className="btn-primary text-lg px-8 py-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .92h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            0540 336 3873
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
              ),
              title: 'WhatsApp',
              val: '+90 540 336 3873',
              href: 'https://wa.me/905403363873',
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .92h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              ),
              title: 'Telefon',
              val: '+90 540 336 3873',
              href: 'tel:+905403363873',
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              ),
              title: 'E-Posta',
              val: 'info@fenetresystems.com',
              href: 'mailto:info@fenetresystems.com',
            },
          ].map((item, i) => (
            <a
              key={i}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex flex-col items-center gap-3 bg-white rounded-2xl p-6 border border-green-100 shadow-card card-hover text-center no-underline"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#e8f5e8' }}>
                {item.icon}
              </div>
              <div className="font-semibold text-slate-600 text-sm">{item.title}</div>
              <div className="font-bold text-slate-700 text-sm break-all">{item.val}</div>
            </a>
          ))}
        </div>

        <div className="mt-12 p-6 bg-white rounded-2xl border border-green-100 shadow-card inline-block">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Cumhuriyet Mah. 2233 Sok. No:4/A <strong>Gebze / Kocaeli</strong></span>
          </div>
        </div>
      </div>
    </section>
  )
}
