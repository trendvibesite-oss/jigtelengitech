"use client";

import React from "react";
import Image from "next/image";

export default function Hero() {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("contact");
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      aria-label="Hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      id="home"
    >
      {/* Background with Scrim & Dark Wash */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            alt="Heavy industrial fabrication workshop with steel structures and welding operations in dimly lit factory, dark moody atmosphere, deep shadows, industrial steel walls"
            className="object-cover bg-gray-900"
            fill
            priority
            src="/assets/images/jigtelen/jigtelen_rocket_gen_img_115d84d49-_1.png"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 hero-scrim" />
        <div className="absolute inset-0 bg-primary/40" />
      </div>

      {/* Floating Animated Blobs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 blob-primary animate-blob-float opacity-30 pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 blob-secondary animate-blob-float-delayed opacity-20 pointer-events-none z-0" />
      <div className="absolute inset-0 noise-overlay opacity-40 pointer-events-none z-0" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-accent-pulse" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Ahmedabad, Gujarat · Est. 2014
            </span>
          </div>

          <h1 className="text-hero-xl font-extrabold text-foreground mb-6">
            Precision Engineering.{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #C8965A, #E0B870, #C8965A)",
              }}
            >
              Heavy Fabrication.
            </span>{" "}
            Trusted Manufacturing.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
            Delivering world-class heavy engineering, fabrication, machining and industrial solutions with 10+ years of excellence from Ahmedabad.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-all duration-300 shadow-lg shine-effect text-base"
              href="#contact"
              onClick={scrollToContact}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              Get Free Quote
            </a>
            <a
              className="whatsapp-btn inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-bold rounded-xl transition-all duration-300 text-base"
              href="https://wa.me/919724584452?text=Hello%2C%20I%20would%20like%20to%20get%20a%20free%20quote%20from%20Jigtel%20Engi%20Tech."
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Right Floating Stats */}
        <div className="absolute bottom-16 right-6 hidden lg:flex flex-col gap-3">
          <div className="glass-card px-5 py-3 rounded-xl flex items-center gap-4">
            <span className="text-2xl font-extrabold text-accent">10+</span>
            <span className="text-xs text-muted-foreground font-medium">
              Years Experience
            </span>
          </div>
          <div className="glass-card px-5 py-3 rounded-xl flex items-center gap-4">
            <span className="text-2xl font-extrabold text-accent">250+</span>
            <span className="text-xs text-muted-foreground font-medium">
              Projects Done
            </span>
          </div>
          <div className="glass-card px-5 py-3 rounded-xl flex items-center gap-4">
            <span className="text-2xl font-extrabold text-accent">50+</span>
            <span className="text-xs text-muted-foreground font-medium">
              Industrial Clients
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
