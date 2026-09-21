"use client";

import React from "react";
import Image from "next/image";

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-primary border-t border-secondary/30 overflow-hidden">
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 blob-primary animate-blob-float opacity-20 pointer-events-none" />

      {/* Pre-footer banner */}
      <div className="relative border-b border-secondary/30">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-section-title font-bold text-foreground mb-2">
              Let&apos;s Build Your Next Industrial Project
            </h3>
            <p className="text-muted-foreground">
              Get expert engineering solutions tailored to your needs.
            </p>
          </div>
          <a
            className="shrink-0 px-8 py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-all duration-300 shadow-lg shine-effect"
            href="https://wa.me/919724584452?text=Hello%2C%20I%20would%20like%20to%20get%20a%20free%20quote%20from%20Jigtel%20Engi%20Tech."
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Free Quote
          </a>
        </div>
      </div>

      {/* 4-column footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center">
                <Image
                  alt="Logo"
                  className="flex-shrink-0 bg-transparent object-contain"
                  height={40}
                  width={40}
                  src="/assets/images/jigtelen/jigtelen_app_logo_png_0.png"
                />
              </div>
              <div>
                <span className="font-bold text-foreground block">
                  Jigtel Engi Tech
                </span>
                <span className="text-accent text-xs tracking-widest uppercase">
                  Heavy Engineering
                </span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Delivering world-class heavy engineering, fabrication, and industrial solutions from Ahmedabad, Gujarat since 2014.
            </p>
            <div className="flex gap-3">
              <a
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg glass-card-light flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-all"
                href="#"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg glass-card-light flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-all"
                href="#"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                </svg>
              </a>
              <a
                aria-label="Twitter"
                className="w-9 h-9 rounded-lg glass-card-light flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-all"
                href="#"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-widest">
              Services
            </h4>
            <ul className="space-y-2">
              {[
                "Heavy Structural Fabrication",
                "Heavy Duty Fabrication",
                "PEB Construction",
                "Pressure Vessel Components",
                "Pipe Handling Systems",
                "Precision Machining",
              ].map((svc, i) => (
                <li key={i}>
                  <a
                    className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-2 cursor-pointer"
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("services");
                    }}
                  >
                    <span className="w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", id: "home" },
                { label: "About Us", id: "about" },
                { label: "Services", id: "services" },
                { label: "Industries", id: "industries" },
                { label: "Contact Us", id: "contact" },
              ].map((link, i) => (
                <li key={i}>
                  <a
                    className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-2 cursor-pointer"
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                  >
                    <span className="w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-widest">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                className="flex items-start gap-3 text-sm text-muted-foreground hover:text-accent transition-colors"
                href="tel:9724584452"
              >
                <svg className="w-4 h-4 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                9724584452
              </a>
              <a
                className="flex items-start gap-3 text-sm text-muted-foreground hover:text-accent transition-colors"
                href="mailto:Jigtelenterprise@gmail.com"
              >
                <svg className="w-4 h-4 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                Jigtelenterprise@gmail.com
              </a>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <svg className="w-4 h-4 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                  <path
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                <span>
                  Shed 46, Pushkar Mahadev Industrial Estate, Vatva GIDC Phase 1, Ahmedabad, Gujarat
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-secondary/30">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© 2026 Jigtel Engi Tech. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="hover:text-accent transition-colors" href="#contact">
              Privacy Policy
            </a>
            <a className="hover:text-accent transition-colors" href="#contact">
              Terms of Service
            </a>
            <a
              className="hover:text-accent transition-colors"
              href="https://wa.me/919724584452?text=Hello%2C%20I%20would%20like%20to%20get%20a%20free%20quote%20from%20Jigtel%20Engi%20Tech."
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
