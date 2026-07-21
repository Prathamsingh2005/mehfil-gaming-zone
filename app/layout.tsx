import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://mehfil-gaming-zone.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Mehfil Gaming Zone & Rooftop Cafe | Jaunpur",
    template: "%s | Mehfil Gaming Zone",
  },

  description:
    "Mehfil Gaming Zone & Rooftop Cafe in Jaunpur offers PS5 gaming, snooker, 8 ball pool, food and a premium rooftop experience.",

  keywords: [
    "Mehfil Gaming Zone",
    "Gaming Zone Jaunpur",
    "PS5 Gaming Jaunpur",
    "Snooker Jaunpur",
    "8 Ball Pool Jaunpur",
    "Rooftop Cafe Jaunpur",
    "Gaming Cafe Jaunpur",
    "Mehfil Rooftop Cafe",
  ],

  authors: [
    {
      name: "Mehfil Gaming Zone",
    },
  ],

  creator: "Mehfil Gaming Zone",
  publisher: "Mehfil Gaming Zone",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Mehfil Gaming Zone & Rooftop Cafe",
    title: "Mehfil Gaming Zone & Rooftop Cafe | Jaunpur",
    description:
      "Experience PS5 gaming, snooker, 8 ball pool, delicious food and premium rooftop vibes in Jaunpur.",
    images: [
      {
        url: "/images/hero/allgames.jpg",
        width: 1200,
        height: 630,
        alt: "Mehfil Gaming Zone and Rooftop Cafe",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mehfil Gaming Zone & Rooftop Cafe",
    description:
      "Premium PS5 gaming, snooker, pool and rooftop cafe experience in Jaunpur.",
    images: ["/images/hero/allgames.jpg"],
  },

  icons: {
    icon: "/images/hero/logo.jpeg",
    shortcut: "/images/hero/logo.jpeg",
    apple: "/images/hero/logo.jpeg",
  },

  manifest: "/manifest.webmanifest",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Gaming and Entertainment",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EntertainmentBusiness",
    name: "Mehfil Gaming Zone & Rooftop Cafe",
    image: `${siteUrl}/images/hero/allgames.jpg`,
    url: siteUrl,
    telephone: "+919555223457",
    priceRange: "₹₹",

    address: {
      "@type": "PostalAddress",
      streetAddress:
        "1st Floor, Mehfil Building, Kaghara, Badlapur Padav",
      addressLocality: "Jaunpur",
      postalCode: "222002",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "12:00",
        closes: "23:59",
      },
    ],

    sameAs: [
      "https://www.instagram.com/mehfil_gamingzone.110",
    ],
  };

  return (
    <html lang="en">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </body>
    </html>
  );
}