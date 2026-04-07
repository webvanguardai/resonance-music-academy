import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resonance Music Academy | Music Lessons Dubai | Piano, Guitar, Vocals",
  description:
    "Premium music lessons in JLT, Dubai. Expert tutors for Piano, Guitar, Violin, Vocals, Drums & Music Theory. All ages welcome. Book your free trial lesson today.",
  keywords:
    "music lessons Dubai, music school JLT, piano lessons Dubai, guitar lessons Dubai, violin lessons Dubai, vocal coaching Dubai, drums lessons Dubai, music theory Dubai, music academy Dubai, Jumeirah Lake Towers music",
  authors: [{ name: "Resonance Music Academy" }],
  creator: "Web Vanguard",
  metadataBase: new URL("https://resonance-music-academy.vercel.app"),
  alternates: {
    canonical: "https://resonance-music-academy.vercel.app",
  },
  openGraph: {
    title: "Resonance Music Academy | Music Lessons Dubai",
    description:
      "Premium music lessons in JLT, Dubai. Piano, Guitar, Violin, Vocals, Drums & Music Theory. Book your free trial lesson.",
    url: "https://resonance-music-academy.vercel.app",
    siteName: "Resonance Music Academy",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Resonance Music Academy - Premium Music Lessons in Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resonance Music Academy | Music Lessons Dubai",
    description:
      "Premium music lessons in JLT, Dubai. Piano, Guitar, Violin, Vocals, Drums & Music Theory.",
    images: [
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EducationalOrganization"],
  name: "Resonance Music Academy",
  description:
    "Premium music lessons in JLT, Dubai. Expert tutors for Piano, Guitar, Violin, Vocals, Drums & Music Theory.",
  url: "https://resonance-music-academy.vercel.app",
  telephone: "+971585324519",
  email: "hello@resonancemusic.ae",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cluster Y, Jumeirah Lake Towers",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.0757,
    longitude: 55.1713,
  },
  image:
    "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=80",
  priceRange: "AED 0 - AED 1200",
  openingHours: "Mo-Sa 09:00-21:00",
  sameAs: [],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Music Courses",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "Piano Lessons" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "Guitar Lessons" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "Violin Lessons" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "Vocal Coaching" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "Drum Lessons" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "Music Theory" } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PLACEHOLDER');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
