"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { heroSlides } from "@/data/content";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`carousel-slide ${idx === currentSlide ? "active" : ""}`}
          >
            <div className="relative w-full h-full">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover bg-gray-200"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Dark Gradient Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to right, rgba(13,11,8,0.92) 0%, rgba(13,11,8,0.75) 50%, rgba(13,11,8,0.55) 100%), linear-gradient(to top, rgba(13,11,8,0.8) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      {/* Floating Decorative Gold Frames */}
      <div
        className="absolute inset-0 z-10 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="frame-float-1 absolute top-[20%] right-[8%] w-24 h-32 rounded-lg opacity-20 hidden lg:block"
          style={{
            border: "3px solid #d4870a",
            boxShadow:
              "0 0 30px rgba(212,135,10,0.3), inset 0 0 20px rgba(212,135,10,0.1)",
          }}
        />
        <div
          className="frame-float-2 absolute top-[45%] right-[18%] w-16 h-20 rounded-md opacity-15 hidden lg:block"
          style={{
            border: "2px solid #f0c060",
            boxShadow: "0 0 20px rgba(240,192,96,0.25)",
          }}
        />
        <div
          className="frame-float-3 absolute bottom-[25%] right-[5%] w-20 h-28 rounded-lg opacity-10 hidden xl:block"
          style={{
            border: "2px solid #d4870a",
            boxShadow: "0 0 25px rgba(212,135,10,0.2)",
          }}
        />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 min-h-screen flex items-center pt-24 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="reveal active delay-100">
              <span
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full border"
                style={{
                  borderColor: "rgba(212,135,10,0.4)",
                  background: "rgba(212,135,10,0.12)",
                  color: "#f0c060",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Gandhinagar&apos;s Trusted Framing Studio
              </span>
            </div>

            <h1>
              <span className="text-reveal-wrapper">
                <span className="text-reveal-content delay-200 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white block">
                  All Type Photo
                </span>
              </span>
              <span className="text-reveal-wrapper">
                <span
                  className="text-reveal-content delay-300 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight block"
                  style={{
                    background: "linear-gradient(135deg, #d4870a, #f0c060)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Framing &amp; Printing
                </span>
              </span>
              <span className="text-reveal-wrapper">
                <span className="text-reveal-content delay-400 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white block">
                  Work in Gandhinagar
                </span>
              </span>
            </h1>

            <p className="reveal active delay-500 text-base sm:text-lg text-foreground/75 leading-relaxed max-w-xl">
              Premium canvas prints, LED light frames, acrylic framing &amp; cold
              lamination — handcrafted for homes, offices, and gifts.
            </p>

            <div className="reveal active delay-600 flex flex-wrap gap-4">
              <a
                href="tel:8733081415"
                className="btn-gold flex items-center gap-2.5 px-7 py-4 rounded-full text-base font-bold min-h-[52px]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width={20}
                  height={20}
                >
                  <path
                    fillRule="evenodd"
                    d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                Call Now: 87330 81415
              </a>
              <a
                href="https://wa.me/918733081415?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20photo%20framing%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-7 py-4 rounded-full text-base font-bold min-h-[52px] text-white transition-all duration-300 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  boxShadow: "0 4px 24px rgba(37,211,102,0.35)",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Inquiry
              </a>
            </div>

            <button
              onClick={() => scrollTo("#services")}
              className="reveal active delay-700 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors mt-2 self-start"
              aria-label="Scroll to services"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                width={16}
                height={16}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
              Explore Services
            </button>
          </div>

          {/* Right Column Stat Cards (Hidden on mobile, visible on desktop) */}
          <div className="lg:col-span-5 hidden lg:flex flex-col gap-4">
            <div className="reveal active delay-300">
              <div
                className="flex items-center gap-5 p-5 rounded-2xl border transition-all duration-300 hover:border-accent/50 group"
                style={{
                  background: "rgba(30,26,16,0.7)",
                  backdropFilter: "blur(12px)",
                  borderColor: "rgba(58,48,32,0.8)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(212,135,10,0.15)",
                    border: "1px solid rgba(212,135,10,0.3)",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    width={22}
                    height={22}
                    className="text-accent"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-extrabold counter-number">5000+</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Frames Delivered
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal active delay-400">
              <div
                className="flex items-center gap-5 p-5 rounded-2xl border transition-all duration-300 hover:border-accent/50 group"
                style={{
                  background: "rgba(30,26,16,0.7)",
                  backdropFilter: "blur(12px)",
                  borderColor: "rgba(58,48,32,0.8)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(212,135,10,0.15)",
                    border: "1px solid rgba(212,135,10,0.3)",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    width={22}
                    height={22}
                    className="text-accent"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-extrabold counter-number">12+</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Years Experience
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal active delay-500">
              <div
                className="flex items-center gap-5 p-5 rounded-2xl border transition-all duration-300 hover:border-accent/50 group"
                style={{
                  background: "rgba(30,26,16,0.7)",
                  backdropFilter: "blur(12px)",
                  borderColor: "rgba(58,48,32,0.8)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(212,135,10,0.15)",
                    border: "1px solid rgba(212,135,10,0.3)",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    width={22}
                    height={22}
                    className="text-accent"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-extrabold counter-number">4.9★</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Customer Rating
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal active delay-600">
              <div
                className="p-5 rounded-2xl border"
                style={{
                  background: "rgba(30,26,16,0.7)",
                  backdropFilter: "blur(12px)",
                  borderColor: "rgba(58,48,32,0.8)",
                }}
              >
                <div className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width={18}
                    height={18}
                    className="text-accent shrink-0 mt-0.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest text-accent mb-1">
                      Visit Us
                    </div>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      C-101,102 Radhe Arcade, Near SBI Bank,
                      <br />
                      Kudasan, Gandhinagar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Dots */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
        aria-label="Carousel navigation"
      >
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className="transition-all duration-300"
            style={{
              width: idx === currentSlide ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background:
                idx === currentSlide ? "#d4870a" : "rgba(212,135,10,0.35)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
