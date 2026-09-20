"use client";

import React, { useRef } from "react";

interface TrustFeature {
  id: number;
  iconBg: string;
  iconColor: string;
  iconSvg: React.ReactNode;
  title: string;
  badge: string;
  description: string;
  delay: string;
}

export default function WhyTrustUs() {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = containerRef.current?.querySelectorAll(".spotlight-card");
    if (!cards) return;
    cards.forEach((card) => {
      const rect = (card as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      (card as HTMLElement).style.setProperty("--mouse-x", `${x}px`);
      (card as HTMLElement).style.setProperty("--mouse-y", `${y}px`);
    });
  };

  const features: TrustFeature[] = [
    {
      id: 1,
      iconBg: "bg-yellow-50",
      iconColor: "text-yellow-600",
      iconSvg: (
        <svg
          aria-hidden="true"
          className=""
          data-slot="icon"
          fill="currentColor"
          height="22"
          viewBox="0 0 24 24"
          width="22"
        >
          <path
            clipRule="evenodd"
            d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
            fillRule="evenodd"
          />
        </svg>
      ),
      title: "4.9★ Google Rated",
      badge: "200+ Reviews",
      description:
        "Consistently rated 4.9 stars by 200+ happy families across Gandhinagar and Ahmedabad.",
      delay: "0ms",
    },
    {
      id: 2,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
      iconSvg: (
        <svg
          aria-hidden="true"
          className=""
          data-slot="icon"
          fill="none"
          height="22"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          width="22"
        >
          <path
            d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "Safe & Baby-Friendly",
      badge: "100% Safe",
      description:
        "Our studio maintains optimal temperature, uses hypoallergenic props, and follows strict safety protocols for newborns.",
      delay: "100ms",
    },
    {
      id: 3,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
      iconSvg: (
        <svg
          aria-hidden="true"
          className=""
          data-slot="icon"
          fill="none"
          height="22"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          width="22"
        >
          <path
            d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "Creative Professional Team",
      badge: "8+ Years",
      description:
        "Our photographers bring 8+ years of experience specializing exclusively in baby and family photography.",
      delay: "200ms",
    },
    {
      id: 4,
      iconBg: "bg-pink-50",
      iconColor: "text-pink-600",
      iconSvg: (
        <svg
          aria-hidden="true"
          className=""
          data-slot="icon"
          fill="none"
          height="22"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          width="22"
        >
          <path
            d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "Premium Props & Setups",
      badge: "30+ Themes",
      description:
        "30+ themed prop sets imported from across India — from rustic to modern, floral to minimal.",
      delay: "0ms",
    },
    {
      id: 5,
      iconBg: "bg-teal-50",
      iconColor: "text-teal-600",
      iconSvg: (
        <svg
          aria-hidden="true"
          className=""
          data-slot="icon"
          fill="none"
          height="22"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          width="22"
        >
          <path
            d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "Comfortable Studio",
      badge: "Fully Equipped",
      description:
        "Spacious, air-conditioned studio with feeding room, changing area, and a relaxed atmosphere for the whole family.",
      delay: "100ms",
    },
    {
      id: 6,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      iconSvg: (
        <svg
          aria-hidden="true"
          className=""
          data-slot="icon"
          fill="none"
          height="22"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          width="22"
        >
          <path
            d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "Quick Delivery",
      badge: "5–7 Days",
      description:
        "Edited photos delivered within 5–7 working days in high resolution. Printed albums available on request.",
      delay: "200ms",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/8 blur-3xl pointer-events-none blob-1" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-secondary/8 blur-3xl pointer-events-none blob-2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="max-w-2xl mb-14 reveal active">
          <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-xs font-bold text-accent-foreground tracking-widest uppercase mb-4">
            Why Parents Trust Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            We Don&apos;t Just Take Photos —
            <br />
            <span className="gradient-text">We Create Memories</span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Little Tots Photography is Gandhinagar&apos;s most trusted baby photography studio — here&apos;s why 500+ families choose us.
          </p>
        </div>

        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="spotlight-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feat) => (
            <div
              key={feat.id}
              className="spotlight-card bg-card rounded-3xl p-6 sm:p-7 border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-pink-50 transition-all duration-400 reveal active"
              style={{ transitionDelay: feat.delay }}
            >
              <div className="relative z-10">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4 ${feat.iconBg} ${feat.iconColor}`}
                >
                  {feat.iconSvg}
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-foreground">
                    {feat.title}
                  </h3>
                  <span className="text-xs font-bold text-secondary bg-secondary/10 px-2.5 py-1 rounded-full whitespace-nowrap ml-2">
                    {feat.badge}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
