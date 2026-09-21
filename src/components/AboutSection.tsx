"use client";

import React from "react";
import Image from "next/image";

export default function AboutSection() {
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

  const capabilities = [
    "Heavy Structural Fabrication",
    "CNC Precision Machining",
    "PEB Construction",
    "Pipe Handling Systems",
    "Pressure Vessel Components",
    "Conveyor Systems",
  ];

  return (
    <section className="py-20 relative overflow-hidden" id="about">
      <div className="absolute top-0 left-0 w-96 h-96 blob-primary animate-blob-float opacity-15 pointer-events-none" />
      <div className="absolute inset-0 noise-overlay opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image Card */}
          <div className="reveal-item">
            <div className="relative group">
              <div className="absolute -inset-3 bg-accent/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative rounded-2xl overflow-hidden glass-card border border-secondary/40 shadow-2xl">
                <div className="relative w-full h-72 md:h-96">
                  <Image
                    alt="Industrial workshop with heavy machinery and fabrication equipment in well-lit clean factory environment"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 bg-gray-900"
                    fill
                    src="/assets/images/jigtelen/jigtelen_photo-1670483109381-8bccb_2.jpg"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 glass-card px-5 py-3 rounded-xl">
                  <p className="text-foreground font-bold text-lg">Jigar Patel</p>
                  <p className="text-accent text-xs font-medium uppercase tracking-widest">
                    Founder &amp; Director
                  </p>
                </div>
              </div>
              <div className="absolute -right-4 top-8 glass-card px-4 py-3 rounded-xl shadow-xl border border-accent/20">
                <p className="text-accent font-extrabold text-2xl">ISO</p>
                <p className="text-muted-foreground text-xs">Certified</p>
              </div>
            </div>
          </div>

          {/* Right Column - Narrative */}
          <div className="space-y-6">
            <div className="reveal-item">
              <span className="text-accent text-xs font-bold uppercase tracking-widest">
                About Jigtel Engi Tech
              </span>
              <h2 className="text-section-title font-extrabold text-foreground mt-2">
                Engineering Excellence Built on{" "}
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #C8965A, #E0B870)",
                  }}
                >
                  Experience
                </span>
              </h2>
            </div>

            <div className="reveal-item">
              <div className="accent-line mb-4" />
              <p className="text-muted-foreground leading-relaxed">
                Founded by{" "}
                <strong className="text-foreground">Jigar Patel</strong> with
                over 10 years of hands-on industry experience, Jigtel Engi Tech
                has grown into one of Gujarat&apos;s most trusted heavy engineering
                and fabrication companies.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Operating from our state-of-the-art facility in Vatva GIDC,
                Ahmedabad, we serve India&apos;s steel, cement, power, and
                infrastructure sectors with precision-engineered solutions — from
                structural fabrication to complex pipe handling systems.
              </p>
            </div>

            <div className="reveal-item grid grid-cols-2 gap-2">
              {capabilities.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <svg
                    className="w-4 h-4 text-accent shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                    />
                  </svg>
                  {item}
                </div>
              ))}
            </div>

            <div className="reveal-item flex flex-col sm:flex-row gap-3">
              <a
                className="inline-flex items-center justify-center px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-accent/90 transition-all shine-effect"
                href="#contact"
                onClick={scrollToContact}
              >
                Learn More About Us
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3 glass-card-light rounded-xl text-foreground font-semibold hover:border-accent/40 transition-all"
                href="tel:9724584452"
              >
                <svg
                  className="w-4 h-4 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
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
          </div>
        </div>
      </div>
    </section>
  );
}
