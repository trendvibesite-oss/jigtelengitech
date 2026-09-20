import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column Story & Metrics */}
          <div>
            <div className="reveal flex items-center gap-3 mb-6">
              <div className="gold-line" />
              <span className="text-gold text-xs font-medium tracking-luxury uppercase">
                Our Story
              </span>
            </div>

            <h2
              className="reveal font-display font-light text-charcoal leading-tight mb-8"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}
            >
              Where Every Glance
              <br />
              <span className="italic text-charcoal-muted">
                Becomes a Memory
              </span>
            </h2>

            <div
              className="reveal space-y-5 text-charcoal-muted font-light leading-relaxed text-base"
              style={{
                borderLeft: "1px solid rgba(201,169,110,0.3)",
                paddingLeft: "1.5rem",
              }}
            >
              <p>
                Kumar Photo Zone is Gandhinagar&apos;s premier wedding photography
                and cinematography studio — built on a deep love for authentic
                storytelling and the art of preserving fleeting moments forever.
              </p>
              <p>
                From the quiet anticipation of getting-ready moments to the
                exuberant joy of Baraat, Sangeet, and Pheras — we capture every
                emotion, every laugh, every tear with cinematic precision and an
                artist&apos;s eye.
              </p>
              <p>
                Our work spans wedding photography, pre-wedding shoots, candid
                coverage, cinematic films, album designing, video editing, and
                custom photo framing — a complete visual legacy for your most
                cherished celebrations.
              </p>
            </div>

            <div className="reveal mt-10 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="font-display text-3xl font-light text-charcoal mb-1">
                  500+
                </div>
                <div className="text-xs text-charcoal-muted uppercase tracking-luxury">
                  Weddings
                </div>
              </div>
              <div className="text-center">
                <div className="font-display text-3xl font-light text-charcoal mb-1">
                  8+
                </div>
                <div className="text-xs text-charcoal-muted uppercase tracking-luxury">
                  Years
                </div>
              </div>
              <div className="text-center">
                <div className="font-display text-3xl font-light text-charcoal mb-1">
                  1200+
                </div>
                <div className="text-xs text-charcoal-muted uppercase tracking-luxury">
                  Happy Families
                </div>
              </div>
            </div>

            <div className="reveal mt-10">
              <a
                href="#services"
                className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-luxury text-charcoal border-b border-charcoal pb-0.5 hover:text-gold hover:border-gold transition-colors duration-300"
              >
                Explore Our Services
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column Arched Frame Visual */}
          <div className="reveal-right relative flex justify-center lg:justify-end">
            {/* Background Circular Ring */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                width: "110%",
                height: "110%",
                border: "1px solid rgba(201,169,110,0.15)",
                transform: "translate(-50%, -50%) rotate(-8deg)",
              }}
            />

            {/* Arched Portrait Container */}
            <div
              className="relative overflow-hidden shadow-luxury img-zoom"
              style={{
                width: "100%",
                maxWidth: "420px",
                height: "560px",
                borderTopLeftRadius: "9999px",
                borderTopRightRadius: "9999px",
                borderBottomLeftRadius: "1rem",
                borderBottomRightRadius: "1rem",
              }}
            >
              <div className="relative w-full h-full">
                <Image
                  src="/assets/images/kpz/kpz_about_bride.jpg"
                  alt="Indian bride in red bridal lehenga, close-up portrait, warm golden hour light, soft bokeh background, intimate emotional mood"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-center bg-gray-200"
                />
              </div>

              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(26,22,20,0.4) 0%, transparent 60%)",
                }}
              />

              {/* Bottom Floating Card */}
              <div
                className="absolute bottom-8 left-8 right-8 p-4 rounded-xl"
                style={{
                  background: "rgba(250,247,240,0.92)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(201,169,110,0.2)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(201,169,110,0.15)" }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.5"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-charcoal text-xs font-semibold">
                      Candid Moments
                    </div>
                    <div className="text-charcoal-muted text-xs font-light">
                      Every emotion, preserved forever
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Rotating Badge Top-Right */}
            <div className="absolute -top-4 -right-4 z-10 hidden lg:block">
              <div className="relative w-20 h-20 flex items-center justify-center float-anim">
                <svg className="rotate-badge w-full h-full" viewBox="0 0 100 100">
                  <path
                    id="aboutBadgePath"
                    d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="transparent"
                  />
                  <text
                    fontSize="9.5"
                    fontFamily="var(--font-dm-sans), sans-serif"
                    fontWeight="500"
                    letterSpacing="2px"
                    fill="#C9A96E"
                  >
                    <textPath href="#aboutBadgePath" startOffset="0%">
                      WEDDING • CANDID • CINEMATIC •
                    </textPath>
                  </text>
                </svg>
                <div
                  className="absolute w-7 h-7 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(201,169,110,0.15)",
                    border: "1px solid rgba(201,169,110,0.4)",
                  }}
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C9A96E"
                    strokeWidth="1.5"
                  >
                    <path d="M23 7l-7 5 7 5V7zM1 5h15a2 2 0 012 2v10a2 2 0 01-2 2H1a2 2 0 01-2-2V7a2 2 0 012-2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
