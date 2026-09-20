export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#booking" },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  span?: string;
  bgStyle?: string;
  hasImage?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  isDark?: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    id: "wedding-photography",
    title: "Wedding Photography",
    description:
      "Full-day candid and portrait coverage of your wedding — from intimate rituals to grand celebrations, every moment preserved with cinematic artistry.",
    span: "md:col-span-2",
    hasImage: true,
    imageSrc: "/assets/images/kpz/kpz_service_couple.jpg",
    imageAlt:
      "Wedding couple holding hands, outdoor ceremony, golden bokeh lights, romantic atmosphere, deep shadows and warm tones",
  },
  {
    id: "pre-wedding",
    title: "Pre-Wedding Shoots",
    description:
      "Creative couple stories in stunning locations — from heritage sites to scenic Gujarat landscapes.",
    span: "md:col-span-1",
    bgStyle: "#FAF7F0",
  },
  {
    id: "cinematography",
    title: "Cinematography",
    description:
      "Cinematic wedding films that feel like feature movies — emotional, sweeping, and unforgettable.",
    span: "md:col-span-1",
    bgStyle: "linear-gradient(135deg, #2C2520 0%, #1A1614 100%)",
    isDark: true,
  },
  {
    id: "videography",
    title: "Videography",
    description:
      "Full-event video documentation — Sangeet, Mehendi, Baraat, and reception covered completely.",
    span: "md:col-span-1",
    bgStyle: "#F0EBE0",
  },
  {
    id: "album-designing",
    title: "Album Designing",
    description:
      "Luxury heirloom photo albums — curated layouts, premium materials, and a lifetime of memories in your hands.",
    span: "md:col-span-2",
    bgStyle: "linear-gradient(135deg, rgba(201,169,110,0.03) 0%, rgba(160,120,64,0.09) 100%)",
  },
  {
    id: "video-editing",
    title: "Video Editing",
    description:
      "Professional post-production — color grading, music synchronisation, and cinematic finishing.",
    span: "md:col-span-1",
    bgStyle: "#FAF7F0",
  },
  {
    id: "photo-framing",
    title: "Photo Framing",
    description:
      "All types of premium frames — canvas prints, acrylic displays, wooden frames, and custom wall art for your home.",
    span: "md:col-span-4",
    bgStyle: "linear-gradient(135deg, #1A1614 0%, #2C2520 100%)",
    isDark: true,
  },
];

export interface PortfolioItem {
  id: number;
  category: "Weddings" | "Pre-Weddings" | "Candid" | "Cinematic" | "Albums";
  title: string;
  src: string;
  alt: string;
  height: string; // h-96 or h-56
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    category: "Weddings",
    title: "Bridal Portrait",
    src: "/assets/images/kpz/kpz_port_1.jpg",
    alt: "Indian bride in red bridal lehenga, golden jewelry, close-up portrait, warm candlelight, deep shadowed background",
    height: "h-96",
  },
  {
    id: 2,
    category: "Pre-Weddings",
    title: "Sunset Couple",
    src: "/assets/images/kpz/kpz_port_2.jpg",
    alt: "Couple embracing outdoors in sunset light, romantic silhouette, golden hour haze, lush greenery background",
    height: "h-56",
  },
  {
    id: 3,
    category: "Candid",
    title: "Ceremony Moment",
    src: "/assets/images/kpz/kpz_port_3.jpg",
    alt: "Wedding ceremony candid moment, emotional family gathering, warm indoor lighting, blurred crowd, intimate feeling",
    height: "h-56",
  },
  {
    id: 4,
    category: "Weddings",
    title: "Groom Portrait",
    src: "/assets/images/kpz/kpz_port_4.jpg",
    alt: "Groom in white sherwani, outdoor wedding setting, bokeh fairy lights, elegant composition, cinematic depth of field",
    height: "h-96",
  },
  {
    id: 5,
    category: "Cinematic",
    title: "Reception Glow",
    src: "/assets/images/kpz/kpz_port_5.jpg",
    alt: "Wedding reception hall, dramatic overhead lighting, fairy lights ceiling, guests dancing, cinematic film-like atmosphere",
    height: "h-56",
  },
  {
    id: 6,
    category: "Pre-Weddings",
    title: "Heritage Shoot",
    src: "/assets/images/kpz/kpz_port_6.jpg",
    alt: "Pre-wedding couple in heritage fort location, Rajasthani architecture, warm morning light, editorial fashion styling",
    height: "h-56",
  },
  {
    id: 7,
    category: "Candid",
    title: "Bridal Joy",
    src: "/assets/images/kpz/kpz_port_7.png",
    alt: "Bride laughing candid moment, getting ready, morning light through window, emotional authentic expression",
    height: "h-56",
  },
  {
    id: 8,
    category: "Albums",
    title: "Heirloom Album",
    src: "/assets/images/kpz/kpz_port_8.png",
    alt: "Luxury wedding photo album open on table, warm ambient light, bokeh background, heirloom quality presentation",
    height: "h-56",
  },
  {
    id: 9,
    category: "Weddings",
    title: "Sacred Pheras",
    src: "/assets/images/kpz/kpz_port_9.png",
    alt: "Indian wedding pheras ritual, sacred fire, couple walking around agni, warm firelight, ceremonial atmosphere",
    height: "h-56",
  },
];

export interface TestimonialItem {
  name: string;
  wedding: string;
  quote: string;
  initials: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    name: "Priya & Mihir Patel",
    wedding: "Wedding in Gandhinagar, March 2025",
    quote:
      "Kumar Photo Zone captured our wedding in a way we never imagined. Every single photograph feels like a painting — the emotions, the colours, the moments. We cry happy tears every time we open our album.",
    initials: "PM",
  },
  {
    name: "Nidhi & Arjun Shah",
    wedding: "Pre-wedding shoot in Ahmedabad, January 2025",
    quote:
      "Our pre-wedding shoot was magical. The team made us feel so comfortable and the results were absolutely stunning. Every photo looks like it belongs in a magazine. Highly recommend Kumar Photo Zone to every couple.",
    initials: "NS",
  },
  {
    name: "Kavya & Rohan Desai",
    wedding: "Wedding in Gandhinagar, November 2024",
    quote:
      "The cinematic film they created for our wedding left our entire family in tears. It's not just a video — it's a film about our love story. The attention to detail, the music selection, the editing — everything is perfect.",
    initials: "KD",
  },
  {
    name: "Sneha & Vivek Mehta",
    wedding: "Wedding in Gandhinagar, February 2025",
    quote:
      "From the Mehendi ceremony to the reception, they captured every laugh, every tear, every dance. The photo album they designed is a treasure we will pass down for generations. Truly the best in Gandhinagar.",
    initials: "SM",
  },
  {
    name: "Ritu & Karan Joshi",
    wedding: "Wedding in Gujarat, December 2024",
    quote:
      "Professional, creative, and genuinely passionate about their work. Kumar Photo Zone understood our vision perfectly and delivered photographs that exceeded every expectation. Our family couldn't be happier.",
    initials: "RJ",
  },
];

export const socialImages = [
  {
    src: "/assets/images/kpz/kpz_social_1.jpg",
    alt: "Wedding ceremony candid moment, warm indoor lighting, emotional family, dark atmospheric venue",
  },
  {
    src: "/assets/images/kpz/kpz_social_2.jpg",
    alt: "Indian bride portrait close-up, red bridal lehenga, golden jewelry, dim candlelit backdrop",
  },
  {
    src: "/assets/images/kpz/kpz_social_3.jpg",
    alt: "Couple romantic sunset outdoor, silhouette embrace, golden hour haze, dark warm tones",
  },
  {
    src: "/assets/images/kpz/kpz_social_4.png",
    alt: "Pre-wedding heritage location shoot, Rajasthani fort, warm morning light, cinematic mood, dark stone walls",
  },
  {
    src: "/assets/images/kpz/kpz_social_5.jpg",
    alt: "Groom in white sherwani outdoor wedding, bokeh fairy lights, dim atmospheric background",
  },
  {
    src: "/assets/images/kpz/kpz_social_6.png",
    alt: "Wedding reception hall cinematic view, dramatic overhead lights, dark atmospheric venue, guests dancing",
  },
];
