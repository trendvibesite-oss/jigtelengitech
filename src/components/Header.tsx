"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    } else if (id === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-500 bg-primary/80 backdrop-blur-md ${
        scrolled ? "top-0 shadow-xl border-b border-secondary/40" : "md:top-10 top-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-16 md:h-20">
        <a
          className="flex items-center gap-3 shrink-0"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          <div className="flex items-center">
            <Image
              alt="Logo"
              className="flex-shrink-0 bg-transparent object-contain"
              height={40}
              width={40}
              src="/assets/images/jigtelen/jigtelen_app_logo_png_0.png"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base md:text-lg text-foreground leading-tight tracking-tight">
              Jigtel Engi Tech
            </span>
            <span className="text-accent text-xs font-medium tracking-widest uppercase hidden sm:block">
              Heavy Engineering
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          <a
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-200"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            Home
          </a>
          <a
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-200"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
          >
            About Us
          </a>
          <a
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-200"
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("services");
            }}
          >
            Services
          </a>
          <a
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-200"
            href="#industries"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("industries");
            }}
          >
            Industries
          </a>
          <a
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-200"
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
          >
            Projects
          </a>
          <a
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-200"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
          >
            Contact Us
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            className="whatsapp-btn flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-semibold transition-all duration-300"
            href="https://wa.me/919724584452?text=Hello%2C%20I%20would%20like%20to%20get%20a%20quote%20from%20Jigtel%20Engi%20Tech."
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
          <a
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-accent text-accent text-sm font-semibold hover:bg-accent hover:text-white transition-all duration-300"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
          >
            Request Quote
          </a>
        </div>

        <button
          aria-label="Open menu"
          className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-secondary/30 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span
            className={`block w-5 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-primary/95 backdrop-blur-xl border-b border-secondary/40 px-6 py-6 animate-fade-in-up">
          <div className="flex flex-col gap-3">
            <a
              className="px-3 py-2 text-base font-semibold text-foreground hover:text-accent transition-colors"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
              }}
            >
              Home
            </a>
            <a
              className="px-3 py-2 text-base font-semibold text-foreground hover:text-accent transition-colors"
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
            >
              About Us
            </a>
            <a
              className="px-3 py-2 text-base font-semibold text-foreground hover:text-accent transition-colors"
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("services");
              }}
            >
              Services
            </a>
            <a
              className="px-3 py-2 text-base font-semibold text-foreground hover:text-accent transition-colors"
              href="#industries"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("industries");
              }}
            >
              Industries
            </a>
            <a
              className="px-3 py-2 text-base font-semibold text-foreground hover:text-accent transition-colors"
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
            >
              Projects
            </a>
            <a
              className="px-3 py-2 text-base font-semibold text-foreground hover:text-accent transition-colors"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
            >
              Contact Us
            </a>
            <div className="pt-4 flex flex-col gap-3 border-t border-secondary/30">
              <a
                className="whatsapp-btn flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-white text-sm font-semibold"
                href="https://wa.me/919724584452?text=Hello%2C%20I%20would%20like%20to%20get%20a%20quote%20from%20Jigtel%20Engi%20Tech."
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp Us
              </a>
              <a
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-accent text-accent text-sm font-semibold"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
              >
                Request Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
