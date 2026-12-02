import type { Metadata } from 'next'
import './globals.css'
import Analytics from '@/components/Analytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.corehoodcleaning.com'),
  title: {
    default: '#1 Hood Cleaning San Diego | NFPA 96 Certified | Core Hood Cleaning',
    template: '%s | Core Hood Cleaning San Diego'
  },
  description: 'San Diego\'s top-rated commercial hood cleaning company. NFPA 96 certified, 100+ Google reviews, same-day service. Serving all of San Diego County. Call (858) 361-2570.',
  keywords: ['hood cleaning San Diego', 'commercial kitchen exhaust cleaning', 'NFPA 96', 'restaurant hood cleaning', 'grease duct cleaning San Diego'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Core Hood Cleaning',
    title: '#1 Hood Cleaning San Diego | NFPA 96 Certified',
    description: 'San Diego\'s top-rated commercial hood cleaning. NFPA 96 certified, 100+ Google reviews, same-day service.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true }
  }
}

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.corehoodcleaning.com",
  "name": "Core Services Hood Cleaning & Fire Prevention",
  "alternateName": ["Core Hood Cleaning", "Core Services Hood Cleaning"],
  "description": "San Diego's premier NFPA 96 certified commercial kitchen hood cleaning company serving all of San Diego County.",
  "url": "https://www.corehoodcleaning.com",
  "telephone": "+18583612570",
  "email": "chase@corehoodcleaning.com",
  "image": "https://www.corehoodcleaning.com/images/core-hood-cleaning-logo.png",
  "logo": "https://www.corehoodcleaning.com/images/core-hood-cleaning-logo.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "5284 Eastgate Mall",
    "addressLocality": "San Diego",
    "addressRegion": "CA",
    "postalCode": "92121",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 32.8801,
    "longitude": -117.2088
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "areaServed": [
    {"@type": "City", "name": "San Diego"},
    {"@type": "City", "name": "Pacific Beach"},
    {"@type": "City", "name": "La Jolla"},
    {"@type": "City", "name": "Mission Valley"},
    {"@type": "City", "name": "Chula Vista"},
    {"@type": "City", "name": "Oceanside"},
    {"@type": "City", "name": "Carlsbad"},
    {"@type": "City", "name": "Escondido"},
    {"@type": "City", "name": "El Cajon"},
    {"@type": "City", "name": "Vista"},
    {"@type": "City", "name": "San Marcos"},
    {"@type": "City", "name": "National City"},
    {"@type": "City", "name": "La Mesa"},
    {"@type": "City", "name": "Coronado"},
    {"@type": "City", "name": "Encinitas"},
    {"@type": "City", "name": "Del Mar"},
    {"@type": "City", "name": "Miramar"},
    {"@type": "City", "name": "Rancho Bernardo"},
    {"@type": "City", "name": "Poway"},
    {"@type": "City", "name": "Santee"}
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Hood Cleaning Services",
    "itemListElement": [
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Commercial Hood Cleaning"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Filter Exchange Program"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Emergency Hood Cleaning"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "NFPA 96 Compliance Inspection"}}
    ]
  },
  "sameAs": [
    "https://www.google.com/maps/place/Core+Hood+Cleaning"
  ]
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-8EL75F65HH"></script>
      <script dangerouslySetInnerHTML={{ __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-8EL75F65HH');
      `}} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
