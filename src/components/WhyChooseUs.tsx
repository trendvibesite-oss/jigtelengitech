"use client";

import { useEffect, useState, useRef } from "react";

interface CounterStat {
  target: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const stats: CounterStat[] = [
  {
    target: 500,
    suffix: "+",
    label: "Weddings Covered",
    sublabel: "Across Gujarat",
  },
  {
    target: 8,
    suffix: "+",
    label: "Years of Excellence",
    sublabel: "Since 2016",
  },
  {
    target: 1200,
    suffix: "+",
    label: "Happy Families",
    sublabel: "Cherished memories",
  },
  {
    target: 98,
    suffix: "%",
    label: "Client Satisfaction",
    sublabel: "Repeat & referrals",
  },
];

const features = [
  {
    title: "Emotional Storytelling",
    description:
      "We capture the authentic emotions — joy, tears, laughter — not just posed photographs. Every frame tells your real story.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    delay: 0,
  },
  {
    title: "Cinematic Film Quality",
    description:
      "Our wedding films are crafted with professional-grade cinematography equipment, delivering feature-film quality for your memories.",
    icon: (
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
    ),
    delay: 80,
  },
  {
    title: "Attention to Detail",
    description:
      "From the bride's intricate mehndi to the subtle glow of the mandap — we notice what others miss and preserve it forever.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="2" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="22" />
        <line x1="2" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="22" y2="12" />
      </svg>
    ),
    delay: 160,
  },
  {
    title: "Local Gujarat Expertise",
    description:
      "Deep roots in Gandhinagar and Gujarat — we understand local wedding traditions, venues, and the cultural nuances that matter.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    delay: 240,
  },
  {
    title: "Premium Album Finishing",
    description:
      "Luxury heirloom albums, canvas prints, and custom frames — a complete post-wedding experience delivered with perfection.",
    icon: (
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
    ),
    delay: 320,
  },
  {
    title: "Timely Delivery",
    description:
      "We respect your timeline. Edited photographs and films delivered on schedule — no long waits, no compromises on quality.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    delay: 400,
  },
];

export default function WhyChooseUs() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1800; // 1.8s
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            setCounts(
              stats.map((stat) => Math.floor(stat.target * easeProgress))
            );

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCounts(stats.map((stat) => stat.target));
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 px-6 noise-overlay relative"
      style={{
        background: "linear-gradient(180deg, #FAF7F0 0%, #F0EBE0 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="reveal text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="text-gold text-xs font-medium tracking-luxury uppercase">
              Why Choose Us
            </span>
            <div className="gold-line" />
          </div>
          <h2
            className="font-display font-light text-charcoal leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            The Kumar Photo Zone
            <br />
            <span className="italic text-charcoal-muted">Difference</span>
          </h2>
        </div>

        {/* 4 Counter Metrics Cards (Dark Container) */}
        <div
          className="reveal grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 p-8 rounded-3xl"
          style={{
            background: "linear-gradient(135deg, #1A1614 0%, #2C2520 100%)",
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,169,110,0.12)",
              }}
            >
              <div className="counter-num text-5xl font-light text-ivory mb-1">
                {counts[i]}
                {stat.suffix}
              </div>
              <div className="text-gold text-sm font-medium mb-1">
                {stat.label}
              </div>
              <div className="text-ivory/40 text-xs font-light">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>

        {/* 6 Feature Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="reveal service-card p-7 rounded-2xl cursor-default"
              style={{
                background: "#FAF7F0",
                border: "1px solid rgba(201,169,110,0.2)",
                transitionDelay: `${feat.delay}ms`,
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-gold mb-5"
                style={{
                  background: "rgba(201,169,110,0.1)",
                  border: "1px solid rgba(201,169,110,0.2)",
                }}
              >
                {feat.icon}
              </div>
              <h3 className="font-display text-lg font-light text-charcoal mb-3">
                {feat.title}
              </h3>
              <p className="text-charcoal-muted text-sm font-light leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
