import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="py-20"
      style={{
        background:
          "linear-gradient(180deg, var(--background) 0%, #150f06 100%)",
      }}
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column Image & Callout */}
          <div className="lg:col-span-5 reveal-left active">
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ height: "420px" }}
            >
              <div className="relative w-full h-full">
                <Image
                  src="/assets/images/about.jpg"
                  alt="Dark wood photo frames gallery wall with warm dim lighting, deep shadows and rich textures"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover bg-gray-200"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(13,11,8,0.7) 0%, transparent 60%)",
                }}
              />
              <div
                className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl"
                style={{
                  background: "rgba(13,11,8,0.85)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(212,135,10,0.3)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(212,135,10,0.2)" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      width={18}
                      height={18}
                      className="text-accent"
                    >
                      <path
                        fillRule="evenodd"
                        d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest text-accent">
                      Serving Gandhinagar
                    </div>
                    <div className="text-sm font-bold text-foreground">
                      Since 2012 · 5000+ Satisfied Customers
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Story & Stats */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <div className="reveal active inline-flex items-center gap-2 mb-5">
                <span
                  className="text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full"
                  style={{
                    background: "rgba(212,135,10,0.12)",
                    color: "#f0c060",
                    border: "1px solid rgba(212,135,10,0.3)",
                  }}
                >
                  About Us
                </span>
              </div>
              <h2
                id="about-heading"
                className="reveal active delay-100 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-tight"
              >
                Gandhinagar&apos;s Premier
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #d4870a, #f0c060)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Photo Framing Studio
                </span>
              </h2>
              <p className="reveal active delay-200 text-muted-foreground text-base leading-relaxed mb-6">
                Kumar Photo Framing is a trusted name in Gandhinagar offering
                high-quality photo framing and printing services for homes,
                offices, and gifts. Located at Radhe Arcade, Kudasan, we&apos;ve
                been crafting beautiful frames for over 12 years.
              </p>
              <p className="reveal active delay-300 text-muted-foreground text-base leading-relaxed mb-8">
                From canvas photo framing and photo cold lamination to LED light
                photo framing and acrylic photo framing — our skilled craftsmen
                handle every project with care and precision. Walk in or call us
                for custom framing solutions tailored to your needs.
              </p>

              <div className="reveal active delay-400 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div
                  className="p-4 rounded-2xl text-center"
                  style={{
                    background: "rgba(30,26,16,0.7)",
                    border: "1px solid rgba(58,48,32,0.8)",
                  }}
                >
                  <div
                    className="text-xl font-extrabold mb-1"
                    style={{
                      background: "linear-gradient(135deg, #d4870a, #f0c060)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    12+
                  </div>
                  <div className="text-xs font-bold text-muted-foreground leading-tight">
                    Years in Gandhinagar
                  </div>
                </div>

                <div
                  className="p-4 rounded-2xl text-center"
                  style={{
                    background: "rgba(30,26,16,0.7)",
                    border: "1px solid rgba(58,48,32,0.8)",
                  }}
                >
                  <div
                    className="text-xl font-extrabold mb-1"
                    style={{
                      background: "linear-gradient(135deg, #d4870a, #f0c060)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    5000+
                  </div>
                  <div className="text-xs font-bold text-muted-foreground leading-tight">
                    Frames Crafted
                  </div>
                </div>

                <div
                  className="p-4 rounded-2xl text-center"
                  style={{
                    background: "rgba(30,26,16,0.7)",
                    border: "1px solid rgba(58,48,32,0.8)",
                  }}
                >
                  <div
                    className="text-xl font-extrabold mb-1"
                    style={{
                      background: "linear-gradient(135deg, #d4870a, #f0c060)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    5
                  </div>
                  <div className="text-xs font-bold text-muted-foreground leading-tight">
                    Service Types
                  </div>
                </div>

                <div
                  className="p-4 rounded-2xl text-center"
                  style={{
                    background: "rgba(30,26,16,0.7)",
                    border: "1px solid rgba(58,48,32,0.8)",
                  }}
                >
                  <div
                    className="text-xl font-extrabold mb-1"
                    style={{
                      background: "linear-gradient(135deg, #d4870a, #f0c060)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    4.9★
                  </div>
                  <div className="text-xs font-bold text-muted-foreground leading-tight">
                    Customer Rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
