"use client";

import React from "react";
import Image from "next/image";

interface ServiceCard {
  id: number;
  colSpan: string;
  imgSrc: string;
  imgAlt: string;
  badge?: string;
  subheading: string;
  heading: string;
  description: string;
  delay: string;
}

const servicesData: ServiceCard[] = [
  {
    id: 1,
    colSpan: "sm:col-span-2 lg:col-span-2",
    imgSrc: "/assets/images/littletots/littletots_img_12_170183964045.jpg",
    imgAlt:
      "Tiny newborn baby sleeping peacefully in soft props, warm pink pastel studio setup, professional photography",
    badge: "Most Popular",
    subheading: "Newborn & Infant Sessions",
    heading: "Baby Photography Gandhinagar",
    description:
      "Delicate, safe, and utterly precious — we capture your baby's earliest days with the gentlest touch and most creative setups.",
    delay: "0ms",
  },
  {
    id: 2,
    colSpan: "sm:col-span-1 lg:col-span-1",
    imgSrc: "/assets/images/littletots/littletots_gen_13_1a6c71259-17.png",
    imgAlt:
      "Newborn wrapped in cream knit blanket, basket prop, soft studio lighting, artistic pose",
    badge: "Trending",
    subheading: "First 15 Days Magic",
    heading: "Newborn Baby Photographers Gandhinagar",
    description:
      "The first two weeks are fleeting. Let us freeze them forever with artistic newborn poses and dreamy setups.",
    delay: "100ms",
  },
  {
    id: 3,
    colSpan: "sm:col-span-1 lg:col-span-1",
    imgSrc: "/assets/images/littletots/littletots_gen_14_1408ce8e4-17.png",
    imgAlt:
      "Professional baby photography studio setup with premium props, soft boxes, and elegant backdrop",
    subheading: "Studio-Grade Results",
    heading: "Professional Baby Photography",
    description:
      "Premium lighting, curated props, and expert posing for photographs that look straight out of a magazine.",
    delay: "200ms",
  },
  {
    id: 4,
    colSpan: "sm:col-span-1 lg:col-span-1",
    imgSrc: "/assets/images/littletots/littletots_gen_15_15ae0af53-17.png",
    imgAlt:
      "Well-lit photography studio interior with baby props, soft lighting equipment, clean white walls",
    subheading: "Dedicated Studio Space",
    heading: "Baby Photography Studio Gandhinagar",
    description:
      "Our climate-controlled, baby-safe studio in Kudasan features 10+ themed setups ready for your little one.",
    delay: "0ms",
  },
  {
    id: 5,
    colSpan: "sm:col-span-2 lg:col-span-2",
    imgSrc: "/assets/images/littletots/littletots_gen_16_127f1518c-17.png",
    imgAlt:
      "Happy Indian family of four in coordinated outfits, laughing together, bright airy studio backdrop",
    badge: "Family Fav",
    subheading: "Together is Beautiful",
    heading: "Family Photo Studio Gandhinagar",
    description:
      "Capture the warmth, laughter, and love of your whole family in beautifully composed portraits you'll treasure forever.",
    delay: "100ms",
  },
  {
    id: 6,
    colSpan: "sm:col-span-1 lg:col-span-1",
    imgSrc: "/assets/images/littletots/littletots_img_17_165707716081.jpg",
    imgAlt:
      "Expecting mother in flowing floral dress, soft studio lighting, maternity photography golden glow",
    subheading: "Celebrate Your Glow",
    heading: "Maternity Photoshoot Gandhinagar",
    description:
      "You are radiant. Let us document this magical chapter with artistic maternity portraits that celebrate your journey.",
    delay: "200ms",
  },
];

export default function Services() {
  return (
    <section className="py-20 lg:py-28 bg-muted overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 reveal active">
          <span className="inline-block px-4 py-1.5 bg-secondary/15 rounded-full text-xs font-bold text-secondary-foreground tracking-widest uppercase mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Photography Services in{" "}
            <span className="gradient-text">Gandhinagar</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From the first precious days to growing milestones — we offer professional photography for every stage of your family&apos;s journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {servicesData.map((svc) => (
            <div
              key={svc.id}
              className={`${svc.colSpan} group relative bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-pink-100/60 transition-all duration-500 hover:-translate-y-1 reveal-scale active`}
              style={{ transitionDelay: svc.delay }}
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <div className="relative w-full h-full">
                  <Image
                    src={svc.imgSrc}
                    alt={svc.imgAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 bg-gray-200"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                {svc.badge && (
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    {svc.badge}
                  </span>
                )}
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">
                  {svc.subheading}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 leading-snug">
                  {svc.heading}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {svc.description}
                </p>
                <a
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-3 transition-all duration-300"
                  href="#contact"
                >
                  Book Session
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
