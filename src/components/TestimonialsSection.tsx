"use client";

import React from "react";

const testimonials = [
  {
    quote:
      "Jigtel Engi Tech delivered our pipe handling system 2 weeks ahead of schedule with zero dimensional deviations. Their precision is unmatched in Gujarat.",
    initials: "RM",
    name: "Rajesh Mehta",
    role: "Plant Manager",
    company: "Narmada Pipes Ltd, Bharuch",
  },
  {
    quote:
      "We've worked with 5 fabricators over the years. Jigtel's quality control and Jigar Patel's personal attention to each project is what sets them apart.",
    initials: "SP",
    name: "Suresh Patel",
    role: "Project Director",
    company: "Essar Steel Infrastructure, Hazira",
  },
  {
    quote:
      "Their PEB construction team completed our 8,000 sqft warehouse in 45 days. Structural integrity, coating quality — everything was first-class.",
    initials: "MS",
    name: "Manish Shah",
    role: "Operations Head",
    company: "Adani Ports SEZ, Mundra",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-secondary/10 border-y border-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 blob-primary animate-blob-float opacity-15 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-accent text-xs font-bold uppercase tracking-widest">
            Client Feedback
          </span>
          <h2 className="text-section-title font-extrabold text-foreground mt-2">
            What Our Clients Say
          </h2>
          <div className="accent-line mx-auto mt-3" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="testi-reveal glass-card rounded-2xl p-7 border border-secondary/30 service-card-hover relative overflow-hidden"
              style={{
                opacity: 1,
                transform: "translateY(0)",
                transition: "opacity 0.8s ease, transform 0.8s ease, box-shadow 0.4s ease",
              }}
            >
              <div className="absolute top-4 right-6 text-6xl text-accent/10 font-serif leading-none select-none">
                “
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                “{t.quote}”
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
                  <span className="text-accent font-bold text-xs">{t.initials}</span>
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
