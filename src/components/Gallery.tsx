"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { galleryItems } from "@/data/content";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedAlt, setSelectedAlt] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  const openLightbox = (src: string, alt: string) => {
    setSelectedImage(src);
    setSelectedAlt(alt);
  };

  return (
    <section
      id="gallery"
      className="py-20"
      style={{
        background:
          "linear-gradient(180deg, var(--background) 0%, #120f07 50%, var(--background) 100%)",
      }}
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="reveal active inline-flex items-center gap-2 mb-4">
            <span
              className="text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(212,135,10,0.12)",
                color: "#f0c060",
                border: "1px solid rgba(212,135,10,0.3)",
              }}
            >
              Our Work
            </span>
          </div>
          <h2
            id="gallery-heading"
            className="reveal active delay-100 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4"
          >
            Frames That Tell
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #d4870a, #f0c060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Your Story
            </span>
          </h2>
          <p className="reveal active delay-200 text-muted-foreground text-base max-w-xl mx-auto">
            Every frame is crafted with precision. Browse our gallery to see the
            quality we deliver for homes, offices, and gifts across Gandhinagar.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {galleryItems.map((item, idx) => (
            <div
              key={item.id}
              className={`reveal active delay-${
                Math.min((idx % 4) * 100 + 100, 500)
              } gallery-item rounded-2xl overflow-hidden`}
              style={{ height: idx === 0 || idx === 5 ? "280px" : "220px" }}
              onClick={() => openLightbox(item.src, item.alt)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") openLightbox(item.src, item.alt);
              }}
              aria-label={`View ${item.label} in lightbox`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover bg-gray-200"
                  loading={idx < 4 ? "eager" : "lazy"}
                />
              </div>
              <div className="overlay">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold uppercase tracking-widest text-foreground">
                    {item.label}
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    width={16}
                    height={16}
                    className="text-accent"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal active delay-400 text-center mt-10">
          <a
            href="tel:8733081415"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-bold"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              width={18}
              height={18}
            >
              <path
                fillRule="evenodd"
                d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                clipRule="evenodd"
              />
            </svg>
            Order Your Custom Frame
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <div
        className={`lightbox ${selectedImage ? "open" : ""}`}
        onClick={() => setSelectedImage(null)}
        role="dialog"
        aria-modal="true"
        aria-label="Photo lightbox"
      >
        {selectedImage && (
          <>
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
              }}
              onClick={() => setSelectedImage(null)}
              aria-label="Close lightbox"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                width={20}
                height={20}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative max-w-[90vw] max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
              <img
                src={selectedImage}
                alt={selectedAlt}
                className="object-contain max-w-[90vw] max-h-[85vh] rounded-lg"
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
