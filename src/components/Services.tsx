import Image from "next/image";

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 lg:py-32 px-6 noise-overlay relative"
      style={{
        background: "linear-gradient(180deg, #F0EBE0 0%, #FAF7F0 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="text-gold text-xs font-medium tracking-luxury uppercase">
              What We Offer
            </span>
            <div className="gold-line" />
          </div>
          <h2
            className="font-display font-light text-charcoal leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Complete Wedding
            <br />
            <span className="italic text-charcoal-muted">Visual Services</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5">
          {/* Card 1: Wedding Photography (2-col wide, tall with image) */}
          <div
            className="reveal md:col-span-2 relative rounded-2xl overflow-hidden service-card group cursor-default"
            style={{
              minHeight: "340px",
              border: "1px solid rgba(201,169,110,0.15)",
            }}
          >
            <div className="absolute inset-0 img-zoom">
              <div className="relative w-full h-full">
                <Image
                  src="/assets/images/kpz/kpz_service_couple.jpg"
                  alt="Wedding couple holding hands, outdoor ceremony, golden bokeh lights, romantic atmosphere, deep shadows and warm tones"
                  fill
                  className="object-cover grayscale-reveal transition-all duration-700 bg-gray-200"
                />
              </div>
            </div>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(26,22,20,0.85) 0%, rgba(26,22,20,0.3) 60%, transparent 100%)",
              }}
            />
            <div className="absolute bottom-0 left-0 p-8 z-10">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-4 text-gold"
                style={{
                  background: "rgba(201,169,110,0.15)",
                  border: "1px solid rgba(201,169,110,0.3)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-6 h-6"
                >
                  <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-light text-ivory mb-2">
                Wedding Photography
              </h3>
              <p className="text-ivory/70 text-sm font-light leading-relaxed max-w-sm">
                Full-day candid and portrait coverage of your wedding — from intimate rituals to grand celebrations, every moment preserved with cinematic artistry.
              </p>
            </div>
          </div>

          {/* Card 2: Pre-Wedding Shoots (Light) */}
          <div
            className="reveal md:col-span-1 rounded-2xl p-7 service-card cursor-default flex flex-col justify-between relative overflow-hidden"
            style={{
              background: "#FAF7F0",
              border: "1px solid rgba(201,169,110,0.2)",
              minHeight: "220px",
            }}
          >
            <div
              className="absolute top-0 right-0 w-28 h-28 rounded-full pointer-events-none"
              style={{
                background: "rgba(201,169,110,0.06)",
                filter: "blur(30px)",
                transform: "translate(30%, -30%)",
              }}
            />
            <div className="text-gold mb-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
            </div>
            <div>
              <h3 className="font-display text-lg font-light text-charcoal mb-2">
                Pre-Wedding Shoots
              </h3>
              <p className="text-charcoal-muted text-xs font-light leading-relaxed">
                Creative couple stories in stunning locations — from heritage sites to scenic Gujarat landscapes.
              </p>
            </div>
          </div>

          {/* Card 3: Cinematography (Dark) */}
          <div
            className="reveal md:col-span-1 rounded-2xl p-7 service-card cursor-default flex flex-col justify-between relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #2C2520 0%, #1A1614 100%)",
              border: "1px solid rgba(201,169,110,0.15)",
              minHeight: "220px",
            }}
          >
            <div
              className="absolute top-0 right-0 w-28 h-28 rounded-full pointer-events-none"
              style={{
                background: "rgba(201,169,110,0.08)",
                filter: "blur(40px)",
                transform: "translate(30%, -30%)",
              }}
            />
            <div className="text-gold mb-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                <line x1="7" y1="2" x2="7" y2="22" />
                <line x1="17" y1="2" x2="17" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="2" y1="7" x2="7" y2="7" />
                <line x1="2" y1="17" x2="7" y2="17" />
                <line x1="17" y1="17" x2="22" y2="17" />
                <line x1="17" y1="7" x2="22" y2="7" />
              </svg>
            </div>
            <div>
              <h3 className="font-display text-lg font-light text-ivory mb-2">
                Cinematography
              </h3>
              <p className="text-ivory/60 text-xs font-light leading-relaxed">
                Cinematic wedding films that feel like feature movies — emotional, sweeping, and unforgettable.
              </p>
            </div>
          </div>

          {/* Card 4: Videography */}
          <div
            className="reveal md:col-span-1 rounded-2xl p-7 service-card cursor-default flex flex-col justify-between relative overflow-hidden"
            style={{
              background: "#F0EBE0",
              border: "1px solid rgba(201,169,110,0.2)",
              minHeight: "200px",
            }}
          >
            <div className="text-gold mb-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            </div>
            <div>
              <h3 className="font-display text-lg font-light text-charcoal mb-2">
                Videography
              </h3>
              <p className="text-charcoal-muted text-xs font-light leading-relaxed">
                Full-event video documentation — Sangeet, Mehendi, Baraat, and reception covered completely.
              </p>
            </div>
          </div>

          {/* Card 5: Album Designing */}
          <div
            className="reveal md:col-span-2 rounded-2xl p-8 service-card cursor-default flex flex-col justify-between relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(201,169,110,0.03) 0%, rgba(160,120,64,0.09) 100%)",
              border: "1px solid rgba(201,169,110,0.25)",
              minHeight: "200px",
            }}
          >
            <div
              className="absolute bottom-0 right-0 w-40 h-40 rounded-full pointer-events-none"
              style={{
                background: "rgba(201,169,110,0.08)",
                filter: "blur(50px)",
              }}
            />
            <div className="text-gold mb-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
              </svg>
            </div>
            <div>
              <h3 className="font-display text-xl font-light text-charcoal mb-2">
                Album Designing
              </h3>
              <p className="text-charcoal-muted text-sm font-light leading-relaxed max-w-sm">
                Luxury heirloom photo albums — curated layouts, premium materials, and a lifetime of memories in your hands.
              </p>
            </div>
          </div>

          {/* Card 6: Video Editing */}
          <div
            className="reveal md:col-span-1 rounded-2xl p-7 service-card cursor-default flex flex-col justify-between relative overflow-hidden"
            style={{
              background: "#FAF7F0",
              border: "1px solid rgba(201,169,110,0.2)",
              minHeight: "200px",
            }}
          >
            <div className="text-gold mb-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <div>
              <h3 className="font-display text-lg font-light text-charcoal mb-2">
                Video Editing
              </h3>
              <p className="text-charcoal-muted text-xs font-light leading-relaxed">
                Professional post-production — color grading, music synchronisation, and cinematic finishing.
              </p>
            </div>
          </div>

          {/* Card 7: Photo Framing (Full 4-column span banner) */}
          <div
            className="reveal md:col-span-4 rounded-2xl p-8 service-card cursor-default flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #1A1614 0%, #2C2520 100%)",
              border: "1px solid rgba(201,169,110,0.15)",
            }}
          >
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 pointer-events-none"
              style={{
                background: "rgba(201,169,110,0.05)",
                filter: "blur(60px)",
              }}
            />
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-gold"
              style={{
                background: "rgba(201,169,110,0.12)",
                border: "1px solid rgba(201,169,110,0.25)",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <rect x="7" y="7" width="10" height="10" rx="1" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-light text-ivory mb-2">
                Photo Framing
              </h3>
              <p className="text-ivory/60 text-sm font-light leading-relaxed max-w-2xl">
                All types of premium frames — canvas prints, acrylic displays, wooden frames, and custom wall art for your home.
              </p>
            </div>
            <a
              href="#booking"
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wide uppercase rounded-full transition-all duration-300 hover:shadow-gold-sm hover:-translate-y-0.5"
              style={{
                background:
                  "linear-gradient(135deg, #A07840 0%, #C9A96E 50%, #E8C87A 100%)",
                color: "#1A1614",
              }}
            >
              Ask for Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
