"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

const slides = [
  {
    src: "/assets/images/littletots/littletots_img_0_167650992604.jpg",
    alt: "Joyful young girl in soft natural light, bright airy nursery setting, warm gentle tones, pastel background",
  },
  {
    src: "/assets/images/littletots/littletots_gen_1_1a6c71259-17.png",
    alt: "Newborn baby sleeping peacefully wrapped in soft pink fabric, warm studio lighting",
  },
  {
    src: "/assets/images/littletots/littletots_img_2_165453765320.jpg",
    alt: "Happy family portrait outdoors, soft golden hour light, parents holding child",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Hero section"
      className="relative min-h-screen flex overflow-hidden"
      id="home"
    >
      {/* Background Slides */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? "active" : ""}`}
          >
            <div className="relative w-full h-full">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                className="object-cover bg-gray-200"
                sizes="100vw"
              />
            </div>
          </div>
        ))}
        <div className="absolute inset-0 hero-gradient-overlay z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#FEF9F5]/80 to-transparent z-10" />
      </div>

      {/* Floating Animated Blobs */}
      <div className="absolute top-16 right-8 w-40 h-40 rounded-full bg-primary/20 blur-3xl blob-1 z-10 pointer-events-none" />
      <div className="absolute bottom-32 left-8 w-56 h-56 rounded-full bg-secondary/20 blur-3xl blob-2 z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-32 h-32 rounded-full bg-pink-200/25 blur-2xl blob-3 z-10 pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-20 w-full flex flex-col lg:flex-row items-center min-h-screen pt-20 lg:pt-0">
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-16 lg:py-0">
          <div className="inline-flex items-center gap-2 self-start mb-6 px-4 py-2 bg-white/70 backdrop-blur-md rounded-full border border-pink-200 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-xs font-semibold text-foreground tracking-wide">
              Gandhinagar&apos;s Most Loved Studio
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5 drop-shadow-lg animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Best Baby Photography
            <br />
            <span className="text-primary drop-shadow-md">
              Studio in Gandhinagar
            </span>
          </h1>

          <p
            className="text-base sm:text-lg text-white/90 font-medium max-w-xl mb-8 leading-relaxed drop-shadow animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Newborn, Kids, Maternity &amp; Family Photoshoots with Love —
            <br className="hidden sm:block" />
            Every smile, every milestone, beautifully preserved.
          </p>

          <div
            className="flex flex-wrap gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              className="flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-bold text-sm hover:scale-105 hover:shadow-xl hover:shadow-pink-300/50 transition-all duration-300"
              href="#contact"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              Book Now
            </a>
            <a
              className="flex items-center gap-2 bg-white/85 backdrop-blur-sm text-foreground px-7 py-3.5 rounded-full font-bold text-sm hover:bg-white hover:scale-105 hover:shadow-lg transition-all duration-300 border border-white/40"
              href="tel:8758920027"
            >
              <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              Call Now
            </a>
          </div>

          <div
            className="flex flex-wrap gap-3 mt-8 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="text-xs font-semibold text-white/90 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30">
              ✓ Safe for Newborns
            </span>
            <span className="text-xs font-semibold text-white/90 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30">
              ✓ Premium Props
            </span>
            <span className="text-xs font-semibold text-white/90 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30">
              ✓ 4.9★ Rated
            </span>
          </div>
        </div>

        {/* Right Glassmorphism Stat Cards */}
        <div className="lg:w-72 xl:w-80 flex-shrink-0 flex lg:flex-col justify-center gap-4 px-6 lg:px-6 pb-16 lg:pb-0 lg:py-24 lg:border-l border-white/20">
          <div
            className="flex-1 lg:flex-none bg-white/25 backdrop-blur-md border border-white/30 rounded-2xl p-5 lg:p-6 flex flex-col gap-1 reveal active"
            style={{ transitionDelay: "0ms" }}
          >
            <span className="text-2xl mb-1">📸</span>
            <span className="text-2xl lg:text-3xl font-extrabold text-white drop-shadow">
              500+
            </span>
            <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
              Sessions Done
            </span>
          </div>

          <div
            className="flex-1 lg:flex-none bg-white/25 backdrop-blur-md border border-white/30 rounded-2xl p-5 lg:p-6 flex flex-col gap-1 reveal active"
            style={{ transitionDelay: "100ms" }}
          >
            <span className="text-2xl mb-1">⭐</span>
            <span className="text-2xl lg:text-3xl font-extrabold text-white drop-shadow">
              4.9★
            </span>
            <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
              Google Rating
            </span>
          </div>

          <div
            className="flex-1 lg:flex-none bg-white/25 backdrop-blur-md border border-white/30 rounded-2xl p-5 lg:p-6 flex flex-col gap-1 reveal active"
            style={{ transitionDelay: "200ms" }}
          >
            <span className="text-2xl mb-1">🎨</span>
            <span className="text-2xl lg:text-3xl font-extrabold text-white drop-shadow">
              8 Yrs
            </span>
            <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
              Experience
            </span>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-24 lg:bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
