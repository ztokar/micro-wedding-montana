import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL("https://microweddingmontana.com"),
  title: "Montana Micro Wedding Venue | Private Whitefish Ranch With Cabins and a Lodge | North Star Ranch",
  description: "Plan a private Montana micro wedding at North Star Ranch, a 40-acre Whitefish retreat with onsite lodging near Glacier National Park.",
  keywords: "montana micro wedding, micro wedding montana, small wedding venue montana, whitefish wedding venue, glacier national park micro wedding",
  alternates: {
    canonical: "https://microweddingmontana.com/",
    types: { "application/rss+xml": "https://microweddingmontana.com/feed.xml" }
  },
  applicationName: "Montana Micro Wedding",
  authors: [{ name: "North Star Ranch" }],
  creator: "North Star Ranch",
  publisher: "North Star Ranch",
  category: "Wedding Venue",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" }
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"]
  },
  verification: {
    google: "z2pEGNK_5W9MghXfleYgslkSEWsWppx4VdN56OdD5jc",
  },
  openGraph: {
    title: "Montana Micro Wedding Venue | Private Whitefish Ranch With Cabins and a Lodge",
    description: "A private 40-acre Whitefish retreat with onsite lodging near Glacier National Park.",
    type: "website",
    url: "https://microweddingmontana.com",
    siteName: "Montana Micro Wedding",
    images: [{
      url: "/social/home.jpg",
      width: 1200,
      height: 630,
      alt: "Montana Micro Wedding at North Star Ranch near Whitefish and Glacier National Park"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Montana Micro Wedding Venue | Private Whitefish Ranch With Cabins and a Lodge",
    description: "A private 40-acre Whitefish retreat with onsite lodging near Glacier National Park.",
    images: ["/social/home.jpg"]
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const BASE = "https://microweddingmontana.com";
  // One connected set of business details for the whole site: the ranch, and this site as its publication.
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["WeddingVenue", "LodgingBusiness"],
        "@id": `${BASE}/#organization`,
        "name": "North Star Ranch",
        "description": "North Star Ranch is a private 40-acre ranch near Whitefish, Montana, where a small wedding group celebrates and sleeps on one property.",
        "url": `${BASE}/`,
        "logo": `${BASE}/icon.png`,
        "image": `${BASE}/images/ranch-hero.jpg`,
        "telephone": "+1-406-225-7268",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "355 Beaver Lake Rd",
          "addressLocality": "Whitefish",
          "addressRegion": "MT",
          "postalCode": "59937",
          "addressCountry": "US"
        },
        "geo": { "@type": "GeoCoordinates", "latitude": "48.4198", "longitude": "-114.4524" },
        "areaServed": { "@type": "State", "name": "Montana", "sameAs": "https://www.wikidata.org/wiki/Q1212" },
        "sameAs": [
          "https://www.northstarranch.co",
          "https://www.google.com/maps/search/?api=1&query=North+Star+Ranch+Whitefish&query_place_id=ChIJSWi7ngJnZlMR4VJORM_l2SE",
          "https://www.instagram.com/north_star_ranch_whitefish/",
          "https://www.facebook.com/northstarranchwhitefish",
          "https://www.linkedin.com/company/north-star-ranch-llc"
        ],
        "amenityFeature": [
          { "@type": "LocationFeatureSpecification", "name": "40 private acres bordering Flathead National Forest" },
          { "@type": "LocationFeatureSpecification", "name": "Onsite lodging for up to 30 guests" },
          { "@type": "LocationFeatureSpecification", "name": "Five-bedroom chalet, four cabins and an eight-room lodge" },
          { "@type": "LocationFeatureSpecification", "name": "Ceremony lawn and indoor Great Room" }
        ],
        "subjectOf": [{ "@id": `${BASE}/about#webpage` }]
      },
      {
        "@type": "WebSite",
        "@id": `${BASE}/#website`,
        "name": "Montana Micro Wedding",
        "alternateName": "Micro Wedding Montana",
        "url": `${BASE}/`,
        "publisher": { "@id": `${BASE}/#organization` },
        "about": { "@type": "DefinedTerm", "name": "Micro wedding", "description": "A small wedding built around a close group of guests." }
      }
    ]
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="font-body">
        {children}
      </body>
    </html>
  );
}
