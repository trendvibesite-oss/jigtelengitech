import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A1614",
};

export const metadata: Metadata = {
  title: "Kumar Photo Zone — Wedding Photography in Gandhinagar",
  description:
    "Kumar Photo Zone captures timeless wedding stories in Gandhinagar, Gujarat — photography, cinematography, pre-wedding shoots, albums, and frames.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Kumar Photo Zone — Wedding Photography in Gandhinagar",
    description:
      "Capturing love stories with timeless elegance in Gandhinagar, Gujarat.",
    url: "https://kumarphotozone-c1jww35.public.builtwithrocket.new/homepage",
    siteName: "Kumar Photo Zone",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kumar Photo Zone — Wedding Photography in Gandhinagar",
    description:
      "Capturing love stories with timeless elegance in Gandhinagar, Gujarat.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdLocalBusiness = {
    "@context": "https://schema.org",
    "@type": "PhotographyBusiness",
    name: "Kumar Photo Zone",
    description:
      "Wedding photography, pre-wedding shoots, cinematic films, and visual storytelling in Gandhinagar, Gujarat.",
    telephone: "+919876500000",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gandhinagar",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.2156",
      longitude: "72.6369",
    },
    priceRange: "₹₹₹",
    image: "/assets/images/app_logo.png",
    url: "https://kumarphotozone-c1jww35.public.builtwithrocket.new/homepage",
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }}
        />
      </head>
      <body className="antialiased bg-ivory text-charcoal selection:bg-gold selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
