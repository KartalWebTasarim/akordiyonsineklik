import type { Metadata } from 'next'
import './globals.css'
import MobileBar from '@/components/MobileBar'

export const metadata: Metadata = {
  metadataBase: new URL('https://akordiyonsineklik.com.tr'),
  title: 'Akordiyon Sineklik - Pencerelerinizi Böceklerden Koruyun, Hemen Sipariş Verin!',
  description:
    'Akordiyon Sineklik sistemleri ile pencerelerinizi böceklerden koruyun. Premium kalite, profesyonel montaj, Türkiye geneli teslimat. Şimdi keşfedin!',
  keywords:
    'akordiyon sineklik, plise sineklik, sineklik, sineklik firmaları, plise perde, jaluzi perde, honeycomb perde, zip perde, düet perde, pencere sinekliği, kapı sinekliği',
  authors: [{ name: 'Akordiyon Sineklik' }],
  creator: 'Akordiyon Sineklik',
  publisher: 'Akordiyon Sineklik',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://akordiyonsineklik.com.tr',
    siteName: 'Akordiyon Sineklik',
    title: 'Akordiyon Sineklik - Pencerelerinizi Böceklerden Koruyun',
    description:
      'Profesyonel akordiyon sineklik, plise sineklik ve perde sistemleri. Türkiye ve Avrupa geneli teslimat. Montaj dahil.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Akordiyon Sineklik',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@AkordiyonSineklik',
    creator: '@AkordiyonSineklik',
    title: 'Akordiyon Sineklik - Pencerelerinizi Böceklerden Koruyun',
    description:
      'Profesyonel akordiyon sineklik ve perde sistemleri. Türkiye ve Avrupa geneli teslimat.',
  },
  alternates: {
    canonical: 'https://akordiyonsineklik.com.tr',
  },
  other: {
    'google-site-verification': '',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://akordiyonsineklik.com.tr/#organization',
      name: 'Akordiyon Sineklik',
      url: 'https://akordiyonsineklik.com.tr',
      logo: {
        '@type': 'ImageObject',
        url: 'https://akordiyonsineklik.com.tr/logo.png',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+90-540-336-3873',
          contactType: 'customer service',
          areaServed: ['TR', 'EU'],
          availableLanguage: ['Turkish', 'English'],
        },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Cumhuriyet Mah. 2233 Sok. No:4/A',
        addressLocality: 'Gebze',
        addressRegion: 'Kocaeli',
        addressCountry: 'TR',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://akordiyonsineklik.com.tr/#website',
      url: 'https://akordiyonsineklik.com.tr',
      name: 'Akordiyon Sineklik',
      publisher: { '@id': 'https://akordiyonsineklik.com.tr/#organization' },
      inLanguage: 'tr-TR',
    },
    {
      '@type': 'WebPage',
      '@id': 'https://akordiyonsineklik.com.tr/#webpage',
      url: 'https://akordiyonsineklik.com.tr',
      name: 'Akordiyon Sineklik - Pencerelerinizi Böceklerden Koruyun',
      isPartOf: { '@id': 'https://akordiyonsineklik.com.tr/#website' },
      about: { '@id': 'https://akordiyonsineklik.com.tr/#organization' },
      description:
        'Profesyonel akordiyon sineklik sistemleri. Türkiye ve Avrupa geneli teslimat, montaj dahil.',
      inLanguage: 'tr-TR',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Ana Sayfa',
            item: 'https://akordiyonsineklik.com.tr',
          },
        ],
      },
    },
    {
      '@type': 'Product',
      name: 'Akordiyon Sineklik',
      description:
        'Alüminyum profil ve fiberglas file ile üretilen, katlanır mekanizmalı premium akordiyon sineklik sistemi.',
      brand: { '@type': 'Brand', name: 'Akordiyon Sineklik' },
      manufacturer: { '@id': 'https://akordiyonsineklik.com.tr/#organization' },
      category: 'Sineklik Sistemleri',
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'TRY',
        areaServed: ['TR', 'EU'],
        seller: { '@id': 'https://akordiyonsineklik.com.tr/#organization' },
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://akordiyonsineklik.com.tr/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Akordiyon sineklik nedir?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Akordiyon sineklik; alüminyum profilden oluşan taşıyıcı bir çerçeve ve fiberglas ya da polyester file kombinasyonuyla üretilen, açılıp kapanırken akordeon gibi katlanma hareketi yapan modern bir sineklik sistemidir.',
          },
        },
        {
          '@type': 'Question',
          name: 'Montaj hizmeti dahil mi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Evet. Türkiye genelindeki tüm illere yapılan teslimlerde profesyonel montaj hizmeti ücrete dahildir.',
          },
        },
        {
          '@type': 'Question',
          name: 'Avrupa\'ya teslimat yapılıyor mu?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Avrupa\'nın tüm ülkelerine 4-10 iş günü içinde adrese teslim yapılmaktadır. Demonte paketleme ile ürünler güvenle gönderilir.',
          },
        },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#83bd81" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <MobileBar />
      </body>
    </html>
  )
}
