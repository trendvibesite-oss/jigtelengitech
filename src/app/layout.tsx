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
  themeColor: "#060D1A",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jigtelengitech-x4k6i66.public.builtwithrocket.new"),
  title: "Jigtel Engi Tech — Heavy Fabrication & Engineering Ahmedabad",
  description:
    "Jigtel Engi Tech delivers precision heavy fabrication, structural engineering, PEB construction, and pipe handling systems from Ahmedabad, Gujarat. 10+ years, 250+ projects.",
  keywords:
    "Heavy Fabrication Ahmedabad, Structural Fabrication Gujarat, PEB Construction, Pipe Rotator Manufacturer, Industrial Engineering Services",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Jigtel Engi Tech — Heavy Engineering & Fabrication",
    description:
      "World-class heavy engineering, fabrication, and industrial solutions from Ahmedabad, Gujarat.",
    url: "https://jigtelengitech-x4k6i66.public.builtwithrocket.new/",
    siteName: "Jigtel Engi Tech",
    images: [
      {
        url: "/assets/images/jigtelen/jigtelen_app_logo_png_0.png",
        width: 1200,
        height: 630,
        alt: "Jigtel Engi Tech Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jigtel Engi Tech — Heavy Engineering & Fabrication",
    description:
      "World-class heavy engineering, fabrication, and industrial solutions from Ahmedabad, Gujarat.",
    images: ["/assets/images/jigtelen/jigtelen_app_logo_png_0.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdCompany = {
    "@context": "https://schema.org",
    "@type": "ManufacturingBusiness",
    name: "Jigtel Engi Tech",
    image: "/assets/images/jigtelen/jigtelen_app_logo_png_0.png",
    description:
      "Precision heavy fabrication, structural engineering, PEB construction, pipe handling systems, and precision machining.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shed 46, Pushkar Mahadev Industrial Estate, Vatva GIDC Phase 1",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    telephone: "+919724584452",
    email: "Jigtelenterprise@gmail.com",
    url: "https://jigtelengitech-x4k6i66.public.builtwithrocket.new/",
    priceRange: "₹₹₹₹",
  };

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCompany) }}
        />
      </head>
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
