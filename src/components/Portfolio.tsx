"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { portfolioItems, PortfolioItem } from "@/data/kpzContent";

const categories = [
  "All",
  "Weddings",
  "Pre-Weddings",
  "Candid",
  "Cinematic",
  "Albums",
] as const;

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(
    null
  );

  const filteredItems =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextImage = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev !== null ? (prev + 1) % filteredItems.length : 0
      );
    }
  }, [activeLightboxIndex, filteredItems.length]);

  const prevImage = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev !== null
          ? (prev - 1 + filteredItems.length) % filteredItems.length
          : 0
      );
    }
  }, [activeLightboxIndex, filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    if (activeLightboxIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeLightboxIndex, nextImage, prevImage]);

  // For the 'All' tab, group items into 3 columns matching the reference layout:
  // Col 1: items 1, 2, 3
  // Col 2: items 4, 5, 6
  // Col 3: items 7, 8, 9
  const column1 = portfolioItems.slice(0, 3);
  const column2 = portfolioItems.slice(3, 6);
  const column3 = portfolioItems.slice(6, 9);

  const renderCard = (item: PortfolioItem, originalIndex: number) => {
    const isTall = item.id === 1 || item.id === 4;
    return (
      <div
        key={item.id}
        onClick={() => openLightbox(originalIndex)}
        className="cursor-pointer group relative overflow-hidden rounded-xl mb-4 transition-all duration-300 hover:shadow-2xl"
      >
        <div
          className={`relative overflow-hidden img-zoom ${
            isTall ? "h-96" : "h-56"
          }`}
          style={{ height: isTall ? "384px" : "224px" }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover grayscale-reveal transition-all duration-700"
            priority
          />
          {/* Hover overlay with title & expand icon */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5"
            style={{
              background:
                "linear-gradient(to top, rgba(26,22,20,0.85) 0%, transparent 60%)",
            }}
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-ivory text-sm font-display font-light">
                {item.title}
              </span>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(201,169,110,0.2)",
                  border: "1px solid rgba(201,169,110,0.4)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="2"
                  className="w-3 h-3"
                >
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="portfolio"
      className="py-24 lg:py-32 px-6 bg-charcoal noise-overlay relative"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header and Filter Tabs */}
        <div className="reveal visible flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-gold text-xs font-medium tracking-luxury uppercase">
                Our Work
              </span>
            </div>
            <h2
              className="font-display font-light text-ivory leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Signature Portfolio
              <br />
              <span className="italic text-ivory/50">Frames of Forever</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`tab-btn px-4 py-2 text-xs font-medium tracking-wide uppercase rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-gold text-charcoal font-semibold"
                      : "text-ivory/50 hover:text-ivory/80 border border-ivory/10 hover:border-ivory/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Layout */}
        {activeCategory === "All" ? (
          /* Exact 3-Column Structured Layout for 'All' tab matching reference screenshot */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>{column1.map((item, i) => renderCard(item, i))}</div>
            <div>{column2.map((item, i) => renderCard(item, i + 3))}</div>
            <div>{column3.map((item, i) => renderCard(item, i + 6))}</div>
          </div>
        ) : (
          /* Dynamic Grid for Filtered Categories */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item, index) => renderCard(item, index))}
          </div>
        )}

        {/* View Full Portfolio on Instagram CTA Button */}
        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/kumarphotozone"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 text-sm font-medium tracking-wide uppercase rounded-sm text-ivory transition-all duration-300 hover:bg-ivory/5"
            style={{ border: "1px solid rgba(201,169,110,0.3)" }}
          >
            View Full Portfolio on Instagram
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && filteredItems[activeLightboxIndex] && (
        <div
          className="lightbox open fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 backdrop-blur-md p-4"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            aria-label="Close Lightbox"
            className="absolute top-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center text-ivory/70 hover:text-gold transition-colors cursor-pointer"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(201,169,110,0.2)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Prev button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            aria-label="Previous Image"
            className="absolute left-4 md:left-8 z-50 w-12 h-12 rounded-full flex items-center justify-center text-ivory/70 hover:text-gold transition-colors cursor-pointer"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(201,169,110,0.2)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-6 h-6"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Next button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            aria-label="Next Image"
            className="absolute right-4 md:right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center text-ivory/70 hover:text-gold transition-colors cursor-pointer"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(201,169,110,0.2)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-6 h-6"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Image & Caption Container */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={filteredItems[activeLightboxIndex].src}
                alt={filteredItems[activeLightboxIndex].alt}
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-4 text-center">
              <div className="text-gold text-xs font-medium tracking-luxury uppercase mb-1">
                {filteredItems[activeLightboxIndex].category}
              </div>
              <div className="text-ivory font-display text-xl">
                {filteredItems[activeLightboxIndex].title}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
