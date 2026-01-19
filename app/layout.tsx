import type { Metadata } from 'next'
import './globals.css'
import SmoothScrolling from './components/SmoothScrolling'
import Analytics from './components/Analytics'
import LocalBusinessSchema from './components/LocalBusinessSchema'

export const metadata: Metadata = {
  title: 'ADA Studio - Jasa Arsitek Situbondo | Desain Rumah & Bangunan Profesional',
  description: 'ADA Studio adalah jasa arsitek profesional di Situbondo. Kami menyediakan layanan desain rumah, renovasi, dan pembangunan dengan kualitas terbaik. Hubungi kami untuk konsultasi gratis!',
  keywords: [
    'jasa arsitek situbondo',
    'arsitek situbondo',
    'desain rumah situbondo',
    'jasa desain rumah situbondo',
    'arsitek profesional situbondo',
    'renovasi rumah situbondo',
    'desain interior situbondo',
    'jasa bangun rumah situbondo',
    'konsultan arsitektur situbondo',
    'ADA Studio',
    'arsitek jawa timur',
    'desain minimalis situbondo'
  ],
  authors: [{ name: 'ADA Studio' }],
  creator: 'ADA Studio',
  publisher: 'ADA Studio',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://adastudio.com',
    siteName: 'ADA Studio - Jasa Arsitek Situbondo',
    title: 'ADA Studio - Jasa Arsitek Profesional di Situbondo',
    description: 'Jasa arsitek terpercaya di Situbondo. Desain rumah, renovasi, dan pembangunan dengan kualitas terbaik. Konsultasi gratis!',
    images: [
      {
        url: '/assets/Hero.webp',
        width: 1200,
        height: 630,
        alt: 'ADA Studio - Jasa Arsitek Situbondo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ADA Studio - Jasa Arsitek Situbondo',
    description: 'Jasa arsitek profesional di Situbondo. Desain rumah dan bangunan berkualitas tinggi.',
    images: ['/assets/Hero.webp'],
  },
  alternates: {
    canonical: 'https://adastudio.com',
  },
  other: {
    'geo.region': 'ID-JI',
    'geo.placename': 'Situbondo',
    'geo.position': '-7.7063;114.0095',
    'ICBM': '-7.7063, 114.0095',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="lenis">
      <head>
        <LocalBusinessSchema />
        <link rel="canonical" href="https://adastudio.com" />
        <meta name="geo.region" content="ID-JI" />
        <meta name="geo.placename" content="Situbondo" />
        <meta name="geo.position" content="-7.7063;114.0095" />
        <meta name="ICBM" content="-7.7063, 114.0095" />
        <meta name="google-site-verification" content="your-google-verification-code" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ArchitecturalService",
              "name": "ADA Studio",
              "description": "Jasa arsitek profesional di Situbondo yang menyediakan layanan desain rumah, renovasi, dan pembangunan berkualitas tinggi.",
              "url": "https://adastudio.com",
              "telephone": "+62-xxx-xxxx-xxxx",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Perum. Green View Residence, blok Mawar 19",
                "addressLocality": "Situbondo",
                "addressRegion": "Jawa Timur",
                "postalCode": "68300",
                "addressCountry": "ID"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "-7.7063",
                "longitude": "114.0095"
              },
              "openingHours": "Mo-Sa 08:00-17:00",
              "priceRange": "$$",
              "serviceArea": {
                "@type": "GeoCircle",
                "geoMidpoint": {
                  "@type": "GeoCoordinates",
                  "latitude": "-7.7063",
                  "longitude": "114.0095"
                },
                "geoRadius": "50000"
              },
              "sameAs": [
                "https://www.instagram.com/adastudio_/?hl=en",
                "https://www.tiktok.com/@adastudio_arch"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Layanan Arsitektur",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Desain Rumah",
                      "description": "Jasa desain rumah minimalis dan modern"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Renovasi Rumah",
                      "description": "Jasa renovasi dan remodeling rumah"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Desain Interior",
                      "description": "Jasa desain interior rumah dan komersial"
                    }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body>
        <Analytics />
        <SmoothScrolling>
          {children}
        </SmoothScrolling>
      </body>
    </html>
  )
}