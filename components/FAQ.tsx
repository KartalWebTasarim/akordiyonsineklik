'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'Akordiyon sineklik nedir, nasıl çalışır?',
    a: `<p><strong>Akordiyon sineklik</strong>; alüminyum taşıyıcı profil, fiberglas file ve kayar mekanizmadan oluşan katlanır bir koruma sistemidir. Adını, açılıp kapanırken oluşturduğu katlamalı hareketten alır. Bilinen müzik aleti akordeonun körük hareketine benzer biçimde, file bölümleri bir araya gelir ya da açılır.</p>
    <p>Kullanılmadığı zaman sistem, pencere kenarında dar bir şerit hâline gelir ve alanın yüzde seksenini serbest bırakır. Bu özellik <em>balkonlar</em>, <em>tercihen dışa açılan büyük pencereler</em> ve <u>ikili kanat kapılar</u> için belirleyici bir avantaj sunar.</p>
    <p>Mekanizma, sürtünmeyi azaltan çelik bilyeli rulmanlar üzerine kuruludur. Tek parmaklık kuvvetle kayar; çocuklar ve yaşlılar kolaylıkla kullanır.</p>`,
    table: null,
  },
  {
    q: 'Plise sineklik ile akordiyon sineklik arasında ne fark var?',
    a: `<p><strong><a href="/" class="internal-link">Plise sineklik</a></strong>, akordiyon sineklikle aynı kategoridedir; halk arasında bu iki terim büyük ölçüde birbirinin yerine kullanılır. Teknik açıdan plise terimi, filenin katlanma biçimini tanımlar. Akordiyon ifadesi ise mekanizmanın görsel benzetmesini vurgular.</p>
    <p>Bununla birlikte bazı üreticiler, çerçevesiz ve çerçeveli modelleri birbirinden ayırt etmek için bu isimlendirmeleri farklı kullanır. Fenetre Systems katalogunda her iki isim de aynı ürün ailesini kapsar.</p>`,
    table: {
      headers: ['Özellik', 'Akordiyon / Plise Sineklik', 'Sabit Çerçeveli Sineklik'],
      rows: [
        ['Yer Tasarrufu', 'Çok yüksek', 'Yok'],
        ['Kullanım Kolaylığı', 'Tek hareket', 'Söküp takma'],
        ['Büyük Açıklık Uyumu', 'Mükemmel', 'Sınırlı'],
        ['Estetik', 'Modern & minimal', 'Standart'],
        ['Fiyat', 'Orta-Yüksek', 'Düşük-Orta'],
      ],
    },
  },
  {
    q: 'Montaj hizmeti ücrete dahil mi? Kendin monte edebilir miyim?',
    a: `<p><strong>Türkiye genelindeki tüm teslimlerde montaj hizmeti fiyata dahildir.</strong> Ayrı bir ücret talep edilmez. Randevu sistemiyle çalışılır; sipariş tesliminden sonra en kısa sürede montajcı atanır.</p>
    <p>Kendin monte etmek istiyorsanız, demonte paketteki kılavuz yazılı adım adım talimat içerir. Avrupa'ya gönderilen paketlerde özellikle kendi kurulum tercih edildiğinden <em>video QR kodu</em> da kutuya eklenir.</p>
    <ul><li>Montaj süresi: Ortalama 45-90 dakika (pencere başına)</li><li>Gerekli alet: T6 tornavida, su terazisi, cetvel</li><li>Duvar delme zorunluluğu: Hayır; çerçeveye vida ile tutturulur</li></ul>`,
    table: null,
  },
  {
    q: 'Ölçü nasıl alınır? Yanlış ölçü alırsam ne olur?',
    a: `<p>Ölçüm yöntemi, <strong>net açıklık</strong> esasına dayanır: Pencere ya da kapı çerçevesinin iç genişliği ve yüksekliği milimetre hassasiyetinde ölçülür. Detaylı ölçüm videosu ve PDF kılavuz WhatsApp'tan paylaşılır.</p>
    <p>Yanlış ölçü gönderilmesi durumunda; 5 mm'ye kadar tolerans dahilinde üretim yapılabilir. 5 mm'yi aşan sapmalar için ürün <u>ücretsiz yeniden üretilir</u> (ilk sipariş için geçerlidir). Bu güvence, müşterinin ölçüm hatası için de uygulanır.</p>
    <p>Teknik ekibimiz, gönderi öncesinde ölçüleri telefon ya da video görüşmesiyle doğrular.</p>`,
    table: null,
  },
  {
    q: 'Hangi malzemelerden üretiliyor? Dayanıklılığı ne kadar?',
    a: `<p>Tüm çerçeveler <strong>6063-T5 alaşım alüminyumdan</strong> üretilir. Bu alaşım, ticari pencere sistemlerinde ve havacılık endüstrisinde kullanılan standarttır. Pas tutmaz, nem almaz, ısı değişimlerinde bükülmez.</p>
    <p>File bölümü 18x16 göz aralıklı <em>fiberglas PVC kaplı</em> dokumadan oluşur. UV dayanımı en az 5 yıl olarak test edilmiştir. Standart sivrisinek, karasinek ve böceklere karşı tam koruma sağlar.</p>
    <ul>
      <li><strong>Çerçeve ömrü:</strong> Normal kullanımda 15-20 yıl</li>
      <li><strong>File ömrü:</strong> 5-8 yıl (mevsimsel iklim koşullarına bağlı)</li>
      <li><strong>Mekanizma dayanımı:</strong> 20.000 açma-kapama testi geçmiş</li>
    </ul>`,
    table: null,
  },
  {
    q: 'Tüm pencere ve kapılara uygulanabilir mi?',
    a: `<p>Neredeyse her standart pencere ve kapı türüne uygulanabilir. Yalnızca bazı istisnalar mevcuttur:</p>
    <ul>
      <li>Çok güçlü rüzgar açıklıklarında zip perde sistemi daha uygun olabilir.</li>
      <li>200 cm'yi aşan yükseklik için çift kanatlı ya da bölünmüş sistem önerilir.</li>
      <li>Oval ya da dairesel çerçevelerde uygulanabilirlik proje bazında değerlendirilir.</li>
    </ul>
    <p><strong>Kapı uygulamaları</strong> için yüksek yoğunluklu kablo mekanizması tercih edilir. Kapı kapatıldığında sistem otomatik sıkışma yapmaz; yatay ve dikey hareket serbesttir.</p>`,
    table: null,
  },
  {
    q: "Avrupa'ya nasıl gönderim yapılıyor? Gümrük sorunu çıkar mı?",
    a: `<p>Avrupa genelindeki gönderimler <strong>DDP (Delivered Duty Paid)</strong> ya da <strong>DAP (Delivered at Place)</strong> seçenekleriyle yapılır. DDP seçeneğinde tüm gümrük vergisi Fenetre Systems tarafından karşılanır; alıcıya ek maliyet yansımaz.</p>
    <p>Ürünler demonte paketlenerek standart kargo kutuları hâlinde gönderilir. Toplam ağırlık ve hacim minimize edildiğinden uluslararası kargo maliyeti düşük kalır.</p>`,
    table: {
      headers: ['Bölge', 'Teslimat Süresi', 'Gümrük', 'Ödeme'],
      rows: [
        ['AB Ülkeleri', '4-7 İş Günü', 'DDP / DAP seçeneği', 'EUR / TRY'],
        ['İngiltere', '5-8 İş Günü', 'DAP', 'GBP / TRY'],
        ['KKTC & Kıbrıs', '3-5 İş Günü', 'Kolaylaştırılmış', 'EUR / TRY'],
        ['Diğer Avrupa', '5-10 İş Günü', 'DAP', 'EUR / TRY'],
      ],
    },
  },
  {
    q: 'Temizlik ve bakım nasıl yapılır?',
    a: `<p>Akordiyon sineklik bakımı oldukça basittir. Yılda iki kez yapılan genel temizlik yeterlidir:</p>
    <ol>
      <li>File bölümünü hafif nemli bez veya vakum fırçasıyla silin.</li>
      <li>Profil yüzeyini suya batırılmış mikrofibere bezle silin.</li>
      <li>Raylara altı ayda bir <em>silikon bazlı sprey</em> uygulayın; yağlayıcı ürün kullanmayın.</li>
      <li>Kış aylarında dışarıda açık bırakmaktan kaçının; değilse kuru tutun.</li>
    </ol>
    <p><strong>Kimyasal temizleyici, aseton, tiner</strong> gibi solventler profil boyasına ve PVC kaplı fileye zarar verir; kullanılmamalıdır.</p>`,
    table: null,
  },
  {
    q: 'Garanti kapsamı nedir? Arıza bildirimi nasıl yapılır?',
    a: `<p>Tüm ürünlerde <strong>2 yıl üretim garantisi</strong> sağlanır. Garanti; profil deformasyonu, boya soyulması, mekanizma kırılması ve file dikişi açılmasını kapsar. Kullanıcı kaynaklı mekanik darbe ve kimyasal hasar garanti dışındadır.</p>
    <p>Arıza bildirimi için WhatsApp hattına fotoğraf ve kısa video gönderilir. Teknik ekip genellikle aynı gün içinde geri döner. Yetkili servis kapsamında garanti tamiri <u>ücretsizdir</u>; yedek parça maliyeti Fenetre Systems tarafından karşılanır.</p>`,
    table: null,
  },
  {
    q: 'Fiyatlar nasıl belirleniyor? Online sipariş var mı?',
    a: `<p>Fiyatlandırma, pencere ölçüsüne ve seçilen ürün modeline göre <strong>ölçüye özel hesaplanır</strong>. Katalog fiyatı yoktur; sabit bir ücret listesi paylaşmak müşteriyi yanıltabileceğinden her sipariş ayrı değerlendirilir.</p>
    <p>Online teklif almak için WhatsApp üzerinden ölçülerinizi iletin. Genellikle 30 dakika-2 saat içinde fiyat teklifiniz hazır olur. Onay verdikten sonra banka havalesi, kredi kartı veya kapıda ödeme seçenekleriyle ödeme yapılabilir.</p>
    <ul>
      <li>Minimum sipariş: 1 adet</li>
      <li>Toplu sipariş indirimi: 5 adet ve üzeri için ayrıca görüşülür</li>
      <li>Ödeme seçenekleri: Havale, EFT, Kredi Kartı (3D Secure)</li>
    </ul>`,
    table: null,
  },
  {
    q: 'Bayilik veya toptan satın alma mümkün mü?',
    a: `<p>Türkiye'nin her şehrinde ve Avrupa'nın tüm ülkelerinde <strong>bayilik başvuruları</strong> açıktır. Bayiler stok tutmak zorunda değildir; siparişler doğrudan fabrikadan müşteriye gönderilir.</p>
    <p>Bayi paketine dahil olanlar:</p>
    <ul>
      <li>Teknik ürün eğitimi (online ve yüz yüze)</li>
      <li>Ölçüm kiti ve numune seti</li>
      <li>Bölgesel pazarlama materyali</li>
      <li>Özel fiyat tarifesi</li>
      <li>Öncelikli teknik destek</li>
    </ul>
    <p>Başvuru için WhatsApp'tan <em>"Bayilik başvurusu"</em> yazmanız yeterlidir.</p>`,
    table: null,
  },
  {
    q: 'Honeycomb perde gerçekten yalıtım sağlar mı?',
    a: `<p><strong><a href="/" class="internal-link">Honeycomb perde</a></strong>, petek şeklindeki hava kanalları sayesinde oda ile cam arasında bir tampon bölge oluşturur. Bu bölge ısı iletimini yavaşlatır. Tek katman honeycomb, yaklaşık <em>R1.5 - R2.0</em> termal direnç değeri sunar.</p>
    <p>Çift katman modeller ise <u>R3.0'a kadar</u> çıkabilir; bu değer, standart perdelere kıyasla dört ila altı kat daha yüksek yalıtım anlamına gelir.</p>
    <p>Ses yalıtımına da katkı sağlar; özellikle şehir içi gürültüde belirgin azalma hissedilir. Tam karanlık (blackout) seçeneği mevcuttur.</p>`,
    table: {
      headers: ['Katman', 'Termal Direnç (R)', 'Ses Azaltımı', 'Işık Kontrol'],
      rows: [
        ['Tek Katman', 'R1.5 - R2.0', '%15-20 azalma', 'Filtreleme'],
        ['Çift Katman', 'R2.5 - R3.0', '%25-35 azalma', 'Yoğun filtreleme'],
        ['Blackout', 'R2.0 - R2.5', '%20-30 azalma', 'Tam karartma'],
      ],
    },
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="sss" className="py-24 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="tag-badge mb-4 inline-block">Sıkça Sorulan Sorular</span>
          <h2 className="font-extrabold text-slate-700 mb-5" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Aklınızdaki Her Soruya{' '}
            <span className="gradient-text">Net Yanıt</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg leading-relaxed">
            Sipariş öncesinde en çok sorulan on iki soru ve kapsamlı yanıtları.
            Cevabını bulamadığınız soruları WhatsApp&apos;tan iletebilirsiniz.
          </p>
        </div>

        <div className="rounded-3xl border border-green-100 shadow-card overflow-hidden bg-white">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className="w-full flex items-start gap-4 px-6 py-5 text-left hover:bg-green-50/50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 transition-all duration-200"
                  style={{ background: open === i ? '#404e5e' : '#83bd81' }}
                >
                  {open === i ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <path d="M5 12h14"/>
                    </svg>
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14"/>
                    </svg>
                  )}
                </span>
                <span className="font-semibold text-slate-700 text-base leading-snug pr-4">{faq.q}</span>
              </button>
              <div className={`faq-answer ${open === i ? 'open' : ''}`}>
                <div
                  className="px-6 pb-6 pl-[3.75rem] text-slate-500 text-sm leading-relaxed space-y-3 faq-content"
                  dangerouslySetInnerHTML={{ __html: faq.a }}
                />
                {faq.table && (
                  <div className="px-6 pb-6 pl-[3.75rem] overflow-x-auto">
                    <table className="faq-table">
                      <thead>
                        <tr>
                          {faq.table.headers.map((h, hi) => (
                            <th key={hi}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {faq.table.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-slate-500 mb-4">
            Burada yanıt bulamadığınız sorularınız için:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/905403363873?text=Merhaba%2C%20sorum%20var."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              WhatsApp&apos;tan Sorun
            </a>
            <a href="mailto:info@fenetresystems.com" className="btn-outline">
              E-posta Gönderin
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
