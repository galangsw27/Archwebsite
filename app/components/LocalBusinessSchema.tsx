const LocalBusinessSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://adastudio.com",
    "name": "ADA Studio",
    "alternateName": "ADA Studio Situbondo",
    "description": "Jasa arsitek profesional di Situbondo yang menyediakan layanan desain rumah, renovasi, dan pembangunan berkualitas tinggi dengan pendekatan modern dan fungsional.",
    "url": "https://adastudio.com",
    "telephone": "+62-xxx-xxxx-xxxx",
    "email": "hello@adastudio.com",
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
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "17:00"
      }
    ],
    "priceRange": "$$",
    "paymentAccepted": "Cash, Bank Transfer",
    "currenciesAccepted": "IDR",
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": "-7.7063",
        "longitude": "114.0095"
      },
      "geoRadius": "50000"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Situbondo"
      },
      {
        "@type": "State",
        "name": "Jawa Timur"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Layanan Arsitektur ADA Studio",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Jasa Desain Rumah",
            "description": "Layanan desain rumah minimalis modern, rumah tropis, dan berbagai gaya arsitektur sesuai kebutuhan klien"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Jasa Renovasi Rumah",
            "description": "Layanan renovasi dan remodeling rumah untuk meningkatkan fungsi dan estetika bangunan"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Jasa Desain Interior",
            "description": "Desain interior rumah dan komersial yang menggabungkan fungsi dan keindahan"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Jasa Pembangunan",
            "description": "Layanan pembangunan lengkap dari pondasi hingga finishing dengan kualitas terjamin"
          }
        }
      ]
    },
    "sameAs": [
      "https://www.instagram.com/adastudio_/?hl=en",
      "https://www.tiktok.com/@adastudio_arch"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "50",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Budi Santoso"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Pelayanan ADA Studio sangat profesional. Desain rumah kami sesuai dengan keinginan dan budget. Highly recommended!"
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export default LocalBusinessSchema