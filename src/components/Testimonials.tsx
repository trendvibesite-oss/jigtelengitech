"use client";

import { useState, useEffect } from "react";
import { testimonialsData } from "@/data/kpzContent";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-cycle every 6 seconds, pausing if user interacts
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setCurrentIndex((current) =>
      current === 0 ? testimonialsData.length - 1 : current - 1
    );
  };

  const next = () => {
    setCurrentIndex((current) => (current + 1) % testimonialsData.length);
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 px-6 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #F0EBE0 0%, #FAF7F0 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="text-gold text-xs font-medium tracking-luxury uppercase">
              Client Stories
            </span>
            <div className="gold-line" />
          </div>
          <h2
            className="font-display font-light text-charcoal leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Words from Our
            <br />
            <span className="italic text-charcoal-muted">Beloved Couples</span>
          </h2>
        </div>

        {/* Carousel Card */}
        <div className="reveal relative">
          <div
            className="testimonial-card p-10 lg:p-14 rounded-3xl text-center relative transition-all duration-500"
            style={{
              background: "#FAF7F0",
              border: "1px solid rgba(201,169,110,0.2)",
              boxShadow: "0 32px 80px rgba(26,22,20,0.06)",
            }}
          >
            {/* Decorative quotation mark */}
            <div className="font-display text-8xl text-gold/20 leading-none absolute top-4 left-8 select-none">
              “
            </div>

            {/* Initials badge */}
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6 font-display text-lg font-light text-ivory shadow-sm"
              style={{
                background: "linear-gradient(135deg, #A07840 0%, #C9A96E 100%)",
              }}
            >
              {currentTestimonial.initials}
            </div>

            {/* Quote */}
            <blockquote className="font-display text-xl lg:text-2xl font-light text-charcoal leading-relaxed italic mb-8 relative z-10 max-w-3xl mx-auto min-h-[100px] flex items-center justify-center">
              &ldquo;{currentTestimonial.quote}&rdquo;
            </blockquote>

            {/* Subtle Divider */}
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="gold-line" />
              <div className="w-1.5 h-1.5 rounded-full bg-gold/60" />
              <div className="gold-line" />
            </div>

            {/* Couple Name */}
            <div className="text-charcoal font-semibold text-sm mb-1">
              {currentTestimonial.name}
            </div>

            {/* Wedding Details */}
            <div className="text-charcoal-muted text-xs font-light tracking-wide">
              {currentTestimonial.wedding}
            </div>

            {/* 5 Gold Stars */}
            <div className="flex items-center justify-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  viewBox="0 0 24 24"
                  fill="#C9A96E"
                  stroke="#C9A96E"
                  strokeWidth="1"
                  className="w-3.5 h-3.5"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-gold hover:text-charcoal cursor-pointer"
              style={{
                border: "1px solid rgba(201,169,110,0.3)",
                color: "#C9A96E",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-4 h-4"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Indicators */}
            <div className="flex items-center gap-2">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="transition-all duration-300 rounded-full cursor-pointer"
                  style={{
                    width: currentIndex === i ? "24px" : "6px",
                    height: "6px",
                    background:
                      currentIndex === i ? "#C9A96E" : "rgba(201,169,110,0.3)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-gold hover:text-charcoal cursor-pointer"
              style={{
                border: "1px solid rgba(201,169,110,0.3)",
                color: "#C9A96E",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-4 h-4"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Social Proof */}
        <div className="reveal mt-12 text-center">
          <p className="text-charcoal-muted text-sm font-light">
            Trusted by{" "}
            <span className="text-charcoal font-medium">1,200+ families</span>{" "}
            across Gandhinagar and Gujarat
          </p>
        </div>
      </div>
    </section>
  );
}
