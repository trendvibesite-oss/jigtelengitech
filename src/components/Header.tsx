"useclient";

import React, { useState, useEffect } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/90 shadow-sm backdrop-blur-md" : "bg-white/60 backdrop-blur-md"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("home")}
          aria-label="Little Tots Photography home"
          className="flex items-center gap-2 focus:outline-none"
        >
          <svg
            aria-label="Little Tots Photography Logo"
            className=""
            height="52"
            role="img"
            viewBox="0 0 320 110"
            width="140"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="pinkGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="#F9A8C9" />
                <stop offset="100%" stopColor="#F472B6" />
              </linearGradient>
              <linearGradient id="tealGrad" x1="0%" x2="100%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#4ABFB4" />
                <stop offset="100%" stopColor="#2DD4BF" />
              </linearGradient>
            </defs>
            <text
              fill="url(#pinkGrad)"
              fontFamily="'Dancing Script', 'Pacifico', 'Brush Script MT', cursive"
              fontSize="46"
              fontWeight="700"
              letterSpacing="1"
              x="8"
              y="52"
            >
              Little
            </text>
            <text
              fill="url(#tealGrad)"
              fontFamily="'Nunito', 'Poppins', 'Quicksand', 'Arial Rounded MT Bold', sans-serif"
              fontSize="42"
              fontWeight="800"
              letterSpacing="1"
              x="152"
              y="52"
            >
              t
            </text>
            <circle cx="196" cy="36" fill="url(#tealGrad)" r="18" />
            <circle cx="193" cy="29" fill="#FFFFFF" r="3.5" />
            <path
              d="M 189 35 C 189 33, 191 32, 193 33 C 195 34, 197 33, 199 34 C 201 35, 201 38, 199 39 C 197 40, 195 39, 193 40 C 191 41, 189 40, 189 38 Z"
              fill="#FFFFFF"
            />
            <path
              d="M 189 38 C 187 40, 186 43, 188 44"
              fill="none"
              stroke="#FFFFFF"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
            <path
              d="M 199 39 C 201 41, 202 43, 200 44"
              fill="none"
              stroke="#FFFFFF"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
            <text
              fill="url(#tealGrad)"
              fontFamily="'Nunito', 'Poppins', 'Quicksand', 'Arial Rounded MT Bold', sans-serif"
              fontSize="42"
              fontWeight="800"
              letterSpacing="1"
              x="210"
              y="52"
            >
              ts
            </text>
            <text
              fill="#9CA3AF"
              fontFamily="'Cormorant Garamond', 'Playfair Display', Georgia, serif"
              fontSize="11"
              fontWeight="400"
              letterSpacing="5"
              textAnchor="middle"
              x="160"
              y="80"
            >
              PHOTOGRAPHY
            </text>
          </svg>
        </button>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("home")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("portfolio")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
          >
            Portfolio
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("reviews")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
          >
            Reviews
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
          >
            Contact
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollToSection("contact")}
            className="hidden sm:flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-pink-200 hover:scale-105 transition-all duration-300"
          >
            Book Photoshoot
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-full bg-accent text-foreground focus:outline-none"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-border px-6 py-5 shadow-lg animate-fade-in-up">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("home")}
              className="text-left text-base font-semibold text-foreground hover:text-primary transition-colors py-1"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-left text-base font-semibold text-foreground hover:text-primary transition-colors py-1"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-left text-base font-semibold text-foreground hover:text-primary transition-colors py-1"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("reviews")}
              className="text-left text-base font-semibold text-foreground hover:text-primary transition-colors py-1"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-left text-base font-semibold text-foreground hover:text-primary transition-colors py-1"
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full mt-2 text-center bg-primary text-primary-foreground py-3 rounded-full font-bold text-sm shadow-md"
            >
              Book Photoshoot
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
