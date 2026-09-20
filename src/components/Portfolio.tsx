"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PortfolioItem {
  id: number;
  category: "Newborn" | "Kids" | "Maternity" | "Family";
  title: string;
  src: string;
  spanClass: string;
  aspectClass: string;
  delay: string;
}

const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    category: "Newborn",
    title: "Newborn baby sleeping on soft white blanket in studio, warm gentle light, peaceful expression",
    src: "/assets/images/littletots/littletots_img_3_171439592129.jpg",
    spanClass: "col-span-2 lg:col-span-2 row-span-2",
    aspectClass: "min-h-[280px] h-full",
    delay: "0ms",
  },
  {
    id: 2,
    category: "Kids",
    title: "Happy toddler girl laughing in bright studio, pink backdrop, joyful candid moment",
    src: "/assets/images/littletots/littletots_img_4_166973801597.jpg",
    spanClass: "col-span-1",
    aspectClass: "aspect-square",
    delay: "80ms",
  },
  {
    id: 3,
    category: "Maternity",
    title: "Expecting mother in flowing white dress, soft natural light studio, maternity portrait",
    src: "/assets/images/littletots/littletots_gen_5_13740548c-17.png",
    spanClass: "col-span-1",
    aspectClass: "aspect-square",
    delay: "160ms",
  },
  {
    id: 4,
    category: "Family",
    title: "Family of four smiling together outdoors, golden hour soft bokeh background",
    src: "/assets/images/littletots/littletots_img_6_162997660711.jpg",
    spanClass: "col-span-2 lg:col-span-2",
    aspectClass: "aspect-[16/7]",
    delay: "240ms",
  },
  {
    id: 5,
    category: "Newborn",
    title: "Baby boy in cute outfit sitting in wicker basket, studio props, soft pastel tones",
    src: "/assets/images/littletots/littletots_img_7_167271111887.jpg",
    spanClass: "col-span-1",
    aspectClass: "aspect-square",
    delay: "0ms",
  },
  {
    id: 6,
    category: "Kids",
    title: "Young children playing in garden, candid photography, bright natural colours",
    src: "/assets/images/littletots/littletots_gen_8_17946f083-17.png",
    spanClass: "col-span-1",
    aspectClass: "aspect-square",
    delay: "80ms",
  },
  {
    id: 7,
    category: "Family",
    title: "Couple holding newborn baby gently in hospital room, emotional family moment",
    src: "/assets/images/littletots/littletots_img_9_158889094973.jpg",
    spanClass: "col-span-2 lg:col-span-2",
    aspectClass: "aspect-[16/7]",
    delay: "160ms",
  },
  {
    id: 8,
    category: "Maternity",
    title: "Pregnant woman sitting gracefully in garden, floral dress, maternity glow portrait",
    src: "/assets/images/littletots/littletots_img_10_170982315713.jpg",
    spanClass: "col-span-1",
    aspectClass: "aspect-square",
    delay: "240ms",
  },
  {
    id: 9,
    category: "Kids",
    title: "Two siblings hugging and laughing, candid kids photography, warm natural light",
    src: "/assets/images/littletots/littletots_gen_11_161967495-17.png",
    spanClass: "col-span-1",
    aspectClass: "aspect-square",
    delay: "0ms",
  },
];

const categories = ["All", "Newborn", "Kids", "Maternity", "Family"] as const;

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === activeCategory);

  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden" id="portfolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 reveal active">
          <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-xs font-bold text-accent-foreground tracking-widest uppercase mb-4">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Moments That{" "}
            <span className="gradient-text">Last Forever</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            Every frame tells a story. Browse our collection of newborn, kids, maternity and family photography sessions.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 reveal active delay-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn px-5 py-2 rounded-full text-sm font-semibold border transition-all ${
                activeCategory === cat
                  ? "active bg-primary text-primary-foreground border-primary"
                  : "bg-white text-muted-foreground border-border hover:border-primary hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              aria-label={`View photo: ${item.title}`}
              className={`${
                activeCategory === "All" ? item.spanClass : "col-span-1"
              } gallery-item rounded-2xl overflow-hidden cursor-pointer reveal-scale active`}
              role="button"
              style={{ transitionDelay: item.delay }}
              tabIndex={0}
              onClick={() => setLightboxItem(item)}
            >
              <div
                className={`relative w-full ${
                  activeCategory === "All" ? item.aspectClass : "aspect-square"
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover bg-gray-200"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-xs font-semibold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 reveal active delay-200">
          <a
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-bold text-sm hover:scale-105 hover:shadow-lg hover:shadow-pink-200 transition-all duration-300"
            href="#contact"
          >
            Book Your Session
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          aria-label="Photo lightbox"
          aria-modal="true"
          className="lightbox-overlay open"
          role="dialog"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] mx-4 p-2 bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[60vh] sm:h-[75vh]">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-4 flex items-center justify-between border-t border-border bg-white">
              <div>
                <span className="text-xs font-bold text-secondary bg-secondary/10 px-2.5 py-1 rounded-full mr-2">
                  {lightboxItem.category}
                </span>
                <span className="text-xs text-muted-foreground">
                  Little Tots Photography Gandhinagar
                </span>
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                className="px-4 py-1.5 rounded-full bg-accent text-foreground text-xs font-bold hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
