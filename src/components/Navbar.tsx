"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { navItems } from "@/data/kpzContent";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollTo = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "header-glass py-3" : "header-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 group"
          >
            <div className="flex items-center transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/assets/images/app_logo.png"
                alt="Kumar Photo Zone Logo"
                width={36}
                height={36}
                className="flex-shrink-0 object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-display text-sm font-medium tracking-luxury uppercase leading-none transition-colors duration-300 ${
                  isScrolled ? "text-charcoal" : "text-ivory"
                }`}
              >
                Kumar
              </span>
              <span
                className={`font-display text-xs font-light tracking-luxury uppercase leading-none transition-colors duration-300 ${
                  isScrolled ? "text-charcoal-muted" : "text-ivory/70"
                }`}
              >
                Photo Zone
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
                className={`text-xs font-medium tracking-wide uppercase transition-colors duration-300 ${
                  isScrolled
                    ? "text-charcoal/70 hover:text-charcoal"
                    : "text-ivory/80 hover:text-gold"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#booking");
              }}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide uppercase rounded-full transition-all duration-300 hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, #A07840 0%, #C9A96E 50%, #E8C87A 100%)",
                color: "#1A1614",
                boxShadow: "0 4px 16px rgba(201, 169, 110, 0.3)",
              }}
            >
              Book Your Shoot
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              className={`md:hidden flex flex-col gap-1.5 p-1 transition-colors duration-300 ${
                isScrolled ? "text-charcoal" : "text-ivory"
              }`}
            >
              <span className="block h-px w-6 bg-current transition-all duration-400" />
              <span className="block h-px bg-current transition-all duration-400 w-4" />
              <span className="block h-px w-6 bg-current transition-all duration-400" />
            </button>
          </div>
        </div>
      </nav>

      {/* Fullscreen Mobile Drawer */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="flex flex-col h-full px-8 py-12">
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center">
                <Image
                  src="/assets/images/app_logo.png"
                  alt="Kumar Photo Zone Logo"
                  width={32}
                  height={32}
                  className="flex-shrink-0 object-contain"
                />
              </div>
              <span className="font-display text-sm text-ivory tracking-luxury uppercase">
                Kumar Photo Zone
              </span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-ivory/60 hover:text-ivory transition-colors p-1"
              aria-label="Close menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-8 flex-1">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
                className="font-display text-4xl font-light text-ivory/80 hover:text-gold transition-colors duration-300"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pb-8">
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#booking");
              }}
              className="block w-full text-center py-4 text-sm font-semibold tracking-wide uppercase rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, #A07840 0%, #C9A96E 50%, #E8C87A 100%)",
                color: "#1A1614",
              }}
            >
              Book Your Shoot
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
