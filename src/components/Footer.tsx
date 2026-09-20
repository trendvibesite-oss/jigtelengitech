"use client";

import React from "react";

export default function Footer() {
  const scrollToSection = (id: string) => {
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
    <footer className="border-t border-border bg-white py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center sm:items-start justify-between gap-8">
        <div className="flex flex-col items-center sm:items-start gap-3">
          <div className="flex items-center gap-2">
            <svg
              aria-label="Little Tots Photography Logo"
              className=""
              height="48"
              role="img"
              viewBox="0 0 320 110"
              width="130"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="pinkGradFooter" x1="0%" x2="100%" y1="0%" y2="0%">
                  <stop offset="0%" stopColor="#F9A8C9" />
                  <stop offset="100%" stopColor="#F472B6" />
                </linearGradient>
                <linearGradient id="tealGradFooter" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#4ABFB4" />
                  <stop offset="100%" stopColor="#2DD4BF" />
                </linearGradient>
              </defs>
              <text
                fill="url(#pinkGradFooter)"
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
                fill="url(#tealGradFooter)"
                fontFamily="'Nunito', 'Poppins', 'Quicksand', 'Arial Rounded MT Bold', sans-serif"
                fontSize="42"
                fontWeight="800"
                letterSpacing="1"
                x="152"
                y="52"
              >
                t
              </text>
              <circle cx="196" cy="36" fill="url(#tealGradFooter)" r="18" />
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
                fill="url(#tealGradFooter)"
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
          </div>
          <p className="text-xs text-muted-foreground max-w-xs text-center sm:text-left">
            Capturing precious moments in Gandhinagar with love, creativity &amp; care.
          </p>
        </div>

        <div className="flex flex-wrap justify-center sm:justify-end gap-x-8 gap-y-2">
          <button
            onClick={() => scrollToSection("portfolio")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Portfolio
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("reviews")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Reviews
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </button>
          <a
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            href="https://instagram.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          © 2026 Little Tots Photography. All rights reserved.
        </p>
        <div className="flex gap-4 text-xs text-muted-foreground">
          <a className="hover:text-foreground transition-colors" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-foreground transition-colors" href="#">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
