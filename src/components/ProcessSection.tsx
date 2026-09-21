"use client";

import React from "react";

const processes = [
  {
    step: "01",
    title: "Requirement Analysis",
    description:
      "We study your project specs, site conditions, and engineering standards to understand exact requirements.",
  },
  {
    step: "02",
    title: "Engineering Design",
    description:
      "Our engineers produce detailed fabrication drawings, BOQ, and material specifications for approval.",
  },
  {
    step: "03",
    title: "Manufacturing",
    description:
      "Precision fabrication using modern CNC machines, welding stations, and quality raw materials.",
  },
  {
    step: "04",
    title: "Quality Inspection",
    description:
      "Multi-stage dimensional checks, NDT testing, and surface treatment verification before dispatch.",
  },
  {
    step: "05",
    title: "Delivery",
    description:
      "Safe packaging, logistics coordination, and on-site delivery with complete documentation.",
  },
  {
    step: "06",
    title: "Support",
    description:
      "Post-delivery technical support, installation guidance, and ongoing maintenance assistance.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-accent text-xs font-bold uppercase tracking-widest">
            How We Work
          </span>
          <h2 className="text-section-title font-extrabold text-foreground mt-2">
            Our Engineering Process
          </h2>
          <div className="accent-line mx-auto mt-3" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processes.map((p, idx) => (
            <div
              key={idx}
              className="process-reveal group relative glass-card rounded-2xl p-7 border border-secondary/30 service-card-hover overflow-hidden"
              style={{
                opacity: 1,
                transform: "translateY(0)",
                transition: "opacity 0.7s ease, transform 0.7s ease, box-shadow 0.4s ease",
              }}
            >
              <div className="absolute -top-4 -right-4 text-8xl font-extrabold text-secondary/20 select-none pointer-events-none leading-none">
                {p.step}
              </div>
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center mb-5 shadow-lg">
                  <span className="text-white font-extrabold text-sm">{p.step}</span>
                </div>
                <h3 className="font-bold text-foreground text-lg mb-3 group-hover:text-accent transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-accent transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
