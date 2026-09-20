import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0b08",
};

export const metadata: Metadata = {
  title: "Kumar Photo Framing — Photo Framing & Printing Gandhinagar",
  description:
    "Kumar Photo Framing offers canvas prints, LED frames, acrylic & cold lamination photo framing in Gandhinagar. Call 8733081415 for premium quality at affordable prices.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Kumar Photo Framing — Photo Framing & Printing Gandhinagar",
    description:
      "Canvas prints, LED light frames, acrylic framing & cold lamination in Gandhinagar.",
    url: "https://kumarphotoframing-q00b553.public.builtwithrocket.new",
    siteName: "Kumar Photo Framing",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kumar Photo Framing — Photo Framing & Printing Gandhinagar",
    description:
      "Canvas prints, LED light frames, acrylic framing & cold lamination in Gandhinagar.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdLocalBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Kumar Photo Framing",
    description:
      "All type photo framing and printing work in Gandhinagar. Canvas photo framing, cold lamination, LED light frames, acrylic framing, and custom printing.",
    telephone: "+918733081415",
    address: {
      "@type": "PostalAddress",
      streetAddress: "C-101, 102 Radhe Arcade, Near SBI Bank, Kudasan",
      addressLocality: "Gandhinagar",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.2156",
      longitude: "72.6369",
    },
    openingHours: "Mo-Sa 09:00-20:00",
    priceRange: "₹₹",
    image: "/assets/images/app_logo.png",
    url: "https://kumarphotoframing-q00b553.public.builtwithrocket.new",
    sameAs: [],
    hasMap: "https://maps.google.com/?q=Radhe+Arcade+Kudasan+Gandhinagar",
  };

  const jsonLdWebPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Kumar Photo Framing — Photo Framing & Printing Gandhinagar",
    description:
      "Kumar Photo Framing offers canvas prints, LED frames, acrylic & cold lamination photo framing in Gandhinagar.",
    url: "https://kumarphotoframing-q00b553.public.builtwithrocket.new",
    isPartOf: {
      "@type": "WebSite",
      name: "Kumar Photo Framing",
    },
  };

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }}
        />
      </head>
      <body className="antialiased bg-background text-foreground selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
