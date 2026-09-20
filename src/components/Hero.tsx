import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="/assets/images/kpz/kpz_hero.jpg"
            alt="Bride and groom in golden hour light, elegant outdoor ceremony, warm bokeh background, cinematic depth"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center bg-gray-200"
          />
        </div>
      </div>

      {/* Dual Gradient Overlays */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(26,22,20,0.55) 0%, rgba(26,22,20,0.25) 40%, rgba(26,22,20,0.75) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to right, rgba(26,22,20,0.6) 0%, transparent 60%, rgba(26,22,20,0.3) 100%)",
        }}
      />

      {/* Rotating Circular Badge (Top Right) */}
      <div className="absolute top-28 right-8 md:right-16 z-30 hidden md:block">
        <div className="relative w-24 h-24 flex items-center justify-center float-anim">
          <svg className="rotate-badge w-full h-full" viewBox="0 0 100 100">
            <path
              id="heroBadgePath"
              d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="transparent"
            />
            <text
              fontSize="9"
              fontFamily="var(--font-dm-sans), sans-serif"
              fontWeight="500"
              letterSpacing="2.5px"
              fill="#C9A96E"
            >
              <textPath href="#heroBadgePath" startOffset="0%">
                GANDHINAGAR • GUJARAT • INDIA •
              </textPath>
            </text>
          </svg>
          <div
            className="absolute w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(201,169,110,0.15)",
              border: "1px solid rgba(201,169,110,0.4)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C9A96E"
              strokeWidth="1.5"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 pb-20 pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Column */}
          <div className="lg:col-span-8">
            <div
              className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{
                background: "rgba(201,169,110,0.12)",
                border: "1px solid rgba(201,169,110,0.3)",
                backdropFilter: "blur(8px)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-gold" />
              <span className="text-gold text-xs font-medium tracking-luxury uppercase">
                Trusted Wedding Photography in Gandhinagar
              </span>
            </div>

            <h1
              className="hero-title font-display font-light text-ivory leading-none mb-6"
              style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
            >
              Capturing Love Stories
              <br />
              <span className="italic text-gold/90">with Timeless</span>
              <br />
              Elegance
            </h1>

            <p
              className="hero-sub text-ivory/70 font-light leading-relaxed max-w-xl mb-10 text-lg"
              style={{
                borderLeft: "2px solid rgba(201,169,110,0.4)",
                paddingLeft: "1.5rem",
              }}
            >
              Wedding photography, pre-wedding shoots, cinematic films, and
              cherished memories — crafted with emotion and artistry in
              Gandhinagar, Gujarat.
            </p>

            <div className="hero-cta flex flex-col sm:flex-row items-start gap-4">
              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold tracking-wide uppercase rounded-sm transition-all duration-300 hover:shadow-gold-md hover:-translate-y-0.5"
                style={{
                  background:
                    "linear-gradient(135deg, #A07840 0%, #C9A96E 50%, #E8C87A 100%)",
                  color: "#1A1614",
                }}
              >
                Book Your Date
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-medium tracking-wide uppercase rounded-sm text-ivory transition-all duration-300 hover:bg-ivory/10"
                style={{ border: "1px solid rgba(250,247,240,0.3)" }}
              >
                Explore Portfolio
              </a>
            </div>
          </div>

          {/* Right Column Stats Cards */}
          <div className="lg:col-span-4 hero-stats flex flex-col gap-4 lg:items-end">
            <div
              className="p-5 rounded-xl w-full max-w-xs hover:bg-white/10 transition-colors duration-300 cursor-default"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(201,169,110,0.2)",
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-ivory/50 text-xs uppercase tracking-luxury">
                  Weddings
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <div className="counter-num text-3xl font-light text-ivory">
                500+
              </div>
              <div className="text-ivory/40 text-xs mt-0.5">
                Weddings captured
              </div>
            </div>

            <div
              className="p-5 rounded-xl w-full max-w-xs hover:bg-white/10 transition-colors duration-300 cursor-default"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(201,169,110,0.2)",
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-ivory/50 text-xs uppercase tracking-luxury">
                  Experience
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div className="counter-num text-3xl font-light text-ivory">
                8+
              </div>
              <div className="text-ivory/40 text-xs mt-0.5">
                Years of storytelling
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60">
        <span className="text-ivory text-xs tracking-luxury uppercase">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
