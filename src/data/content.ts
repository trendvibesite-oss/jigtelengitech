export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export interface HeroSlide {
  src: string;
  alt: string;
}

export const heroSlides: HeroSlide[] = [
  {
    src: "/assets/images/hero_1.jpg",
    alt: "Elegant gold picture frames arranged on warm cream wall, soft studio lighting, rich warm tones",
  },
  {
    src: "/assets/images/hero_2.png",
    alt: "Dark wood photo frames gallery wall with dim atmospheric lighting, deep shadows and rich textures",
  },
  {
    src: "/assets/images/hero_3.png",
    alt: "Framed canvas prints on dark wall with moody low-key lighting, dramatic shadows, premium display",
  },
  {
    src: "/assets/images/hero_4.jpg",
    alt: "Large framed landscape photograph in dark setting, atmospheric dim lighting, gallery ambiance",
  },
  {
    src: "/assets/images/hero_5.jpg",
    alt: "Premium framed floral photo print, dark studio background, low-key dramatic lighting",
  },
];

export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  featured?: boolean;
}

export const services: ServiceItem[] = [
  {
    id: "canvas",
    badge: "Most Popular",
    title: "Canvas Photo Framing",
    subtitle: "Gandhinagar",
    description:
      "Transform your favourite photos into stunning gallery-wrapped canvas prints. Museum-quality materials, vibrant colours that last decades.",
    featured: true,
  },
  {
    id: "lamination",
    badge: "Protection",
    title: "Photo Cold Lamination",
    subtitle: "Gandhinagar",
    description:
      "Crystal-clear cold lamination that protects your prints from moisture, dust and UV rays — preserving memories for generations.",
  },
  {
    id: "led",
    badge: "Premium",
    title: "LED Light Photo Framing",
    subtitle: "Gandhinagar",
    description:
      "Backlit LED frames that make your photos glow with dramatic effect. Perfect for living rooms, offices and gifting.",
  },
  {
    id: "acrylic",
    badge: "Modern Look",
    title: "Acrylic Photo Framing",
    subtitle: "Gandhinagar",
    description:
      "High-gloss acrylic frames with exceptional clarity and depth. Sleek, modern finish for contemporary interiors.",
  },
  {
    id: "custom",
    badge: "Any Size",
    title: "Custom Photo Printing & Framing",
    subtitle: "All Sizes Available",
    description:
      "Passport photos to 40×60 posters — custom sizes, collages, and personalised designs for every occasion and budget.",
  },
];

export interface GalleryItem {
  id: number;
  label: string;
  src: string;
  alt: string;
  height: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    label: "Canvas Framing",
    src: "/assets/images/gallery_1.jpg",
    alt: "Elegant gold ornate picture frames on cream wall, warm studio lighting, rich golden tones",
    height: "280px",
  },
  {
    id: 2,
    label: "Gallery Wall",
    src: "/assets/images/gallery_2.png",
    alt: "Dark wood gallery wall frames with dim moody lighting, deep shadows and warm tones",
    height: "220px",
  },
  {
    id: 3,
    label: "Art Print Framing",
    src: "/assets/images/gallery_3.jpg",
    alt: "Framed floral art print dark background low-key dramatic atmospheric lighting",
    height: "220px",
  },
  {
    id: 4,
    label: "Canvas Print",
    src: "/assets/images/gallery_4.jpg",
    alt: "Large canvas photo prints dark gallery wall moody dim lighting premium display",
    height: "220px",
  },
  {
    id: 5,
    label: "Landscape Frame",
    src: "/assets/images/gallery_5.jpg",
    alt: "Framed landscape photograph dark setting atmospheric gallery ambiance dim lighting",
    height: "220px",
  },
  {
    id: 6,
    label: "Acrylic Framing",
    src: "/assets/images/gallery_6.jpg",
    alt: "Acrylic frame modern interior dark background high gloss reflective surface",
    height: "280px",
  },
  {
    id: 7,
    label: "Portrait Frame",
    src: "/assets/images/gallery_7.png",
    alt: "Professional photo frame with portrait dark studio dim atmospheric shadows",
    height: "220px",
  },
  {
    id: 8,
    label: "Collage Frame",
    src: "/assets/images/gallery_8.png",
    alt: "Family photo collage frame dark warm background low-key studio lighting",
    height: "220px",
  },
];

export interface WhyUsItem {
  num: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
  reverse?: boolean;
}

export const whyUsItems: WhyUsItem[] = [
  {
    num: "01",
    title: "High Quality Materials",
    description:
      "We use premium archival-grade materials — UV-resistant inks, acid-free mounts, and durable frames that last for decades.",
    stat: "100%",
    statLabel: "Quality Guaranteed",
    reverse: false,
  },
  {
    num: "02",
    title: "Affordable Pricing",
    description:
      "Competitive rates without compromising on quality. Get premium photo framing in Gandhinagar at prices that fit every budget.",
    stat: "₹299",
    statLabel: "Starting Price",
    reverse: true,
  },
  {
    num: "03",
    title: "Fast Delivery",
    description:
      "Same-day and next-day delivery available for most frame sizes. Walk in or order — we deliver to your doorstep in Gandhinagar.",
    stat: "24hr",
    statLabel: "Turnaround",
    reverse: false,
  },
  {
    num: "04",
    title: "Custom Designs",
    description:
      "Fully custom sizes, collages, and creative layouts. We work with you to create exactly the frame you envision.",
    stat: "∞",
    statLabel: "Possibilities",
    reverse: true,
  },
  {
    num: "05",
    title: "Local Trusted Service",
    description:
      "Proudly serving Gandhinagar for over 12 years. Thousands of happy customers in Kudasan and across Gujarat.",
    stat: "5000+",
    statLabel: "Happy Customers",
    reverse: false,
  },
];
