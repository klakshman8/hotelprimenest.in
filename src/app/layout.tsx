import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hotelprimenest.in"),
  title: {
    default: "Hotel Prime Nest Kakinada | Luxury AC & Non-AC Rooms | Best Hotel in Kakinada",
    template: "%s | Hotel Prime Nest Kakinada",
  },
  description:
    "Hotel Prime Nest offers premium luxury AC and Non-AC rooms in Kakinada, Andhra Pradesh. Experience world-class hospitality, modern amenities, and comfortable stay near Kakinada beach. Book now for best rates!",
  keywords: [
    "hotel in kakinada",
    "luxury hotel kakinada",
    "AC rooms kakinada",
    "non AC rooms kakinada",
    "best hotel kakinada",
    "kakinada hotels",
    "hotel near kakinada beach",
    "budget hotel kakinada",
    "hotel prime nest",
    "prime nest kakinada",
    "kakinada accommodation",
    "hotels in kakinada andhra pradesh",
    "kakinada lodge",
    "business hotel kakinada",
    "family hotel kakinada",
  ],
  authors: [{ name: "Hotel Prime Nest" }],
  creator: "Hotel Prime Nest Kakinada",
  publisher: "Hotel Prime Nest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://hotelprimenest.in",
    siteName: "Hotel Prime Nest Kakinada",
    title: "Hotel Prime Nest Kakinada | Luxury AC & Non-AC Rooms",
    description:
      "Experience luxury hospitality at Hotel Prime Nest, Kakinada. Premium AC & Non-AC rooms with modern amenities. Best rates guaranteed!",
    images: [
      {
        url: "/images/og-hotel-prime-nest.jpg",
        width: 1200,
        height: 630,
        alt: "Hotel Prime Nest Kakinada - Luxury Hotel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Prime Nest Kakinada | Luxury AC & Non-AC Rooms",
    description:
      "Experience luxury hospitality at Hotel Prime Nest, Kakinada. Premium AC & Non-AC rooms with modern amenities.",
    images: ["/images/og-hotel-prime-nest.jpg"],
  },
  alternates: {
    canonical: "https://hotelprimenest.in",
  },
  verification: {
    google: "your-google-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Hotel Prime Nest",
  description:
    "Premium luxury hotel offering AC and Non-AC rooms in Kakinada, Andhra Pradesh with modern amenities and world-class hospitality.",
  url: "https://hotelprimenest.in",
  telephone: "+91-9666963799",
  email: "support@hotelprimenest.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bangudi, Kakinada",
    addressLocality: "Kakinada",
    addressRegion: "Andhra Pradesh",
    postalCode: "533001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "16.9891",
    longitude: "82.2475",
  },
  image: "https://hotelprimenest.in/images/og-hotel-prime-nest.jpg",
  starRating: {
    "@type": "Rating",
    ratingValue: "4",
  },
  priceRange: "₹₹",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Room Service", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "24/7 Front Desk", value: true },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "320",
    bestRating: "5",
    worstRating: "1",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
