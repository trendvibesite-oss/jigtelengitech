import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fef9f5",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://littletots-lq4ww23.public.builtwithrocket.new"),
  title: "Little Tots Photography – Best Baby Studio Gandhinagar",
  description:
    "Little Tots Photography in Gandhinagar specializes in newborn, baby, maternity, and family photoshoots. Book your session today — safe, creative, and professional.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Little Tots Photography",
    description: "Newborn, Baby, Maternity & Family Photography in Gandhinagar",
    url: "https://littletots-lq4ww23.public.builtwithrocket.new/",
    siteName: "Little Tots Photography",
    images: [
      {
        url: "/assets/images/littletots/littletots_img_0_167650992604.jpg",
        width: 1200,
        height: 630,
        alt: "Little Tots Photography Studio Gandhinagar",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Little Tots Photography",
    description: "Newborn, Baby, Maternity & Family Photography in Gandhinagar",
    images: ["/assets/images/littletots/littletots_img_0_167650992604.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdStudio = {
    "@context": "https://schema.org",
    "@type": "PhotographyBusiness",
    name: "Little Tots Photography",
    image: "/assets/images/littletots/littletots_logo.png",
    description:
      "Best Baby Photography Studio in Gandhinagar. Newborn, infant, kids, maternity, and family photoshoots.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "C - 09, 10 - Radhe Arcade, Near SBI Bank",
      addressLocality: "Kudasan, Gandhinagar",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.1873",
      longitude: "72.6289",
    },
    telephone: "+918758920027",
    openingHours: "Mo-Sa 10:00-18:00, Su 11:00-16:00",
    priceRange: "₹₹",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "200",
    },
  };

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdStudio) }}
        />
      </head>
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
