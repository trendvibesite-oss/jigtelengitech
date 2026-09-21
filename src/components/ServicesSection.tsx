"use client";

import React from "react";
import Image from "next/image";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  spanClass: string;
  imageHeight: string;
  tags: string[];
}

const servicesData: ServiceItem[] = [
  {
    id: 1,
    title: "Heavy Structural Fabrication",
    description:
      "Industrial structures, pipe structures, steel platforms, and support structures built to exacting standards.",
    image: "/assets/images/jigtelen/jigtelen_rocket_gen_img_15036084b-_3.png",
    alt: "Heavy steel structural fabrication in bright industrial workshop with workers and cranes",
    spanClass: "lg:col-span-2",
    imageHeight: "h-56 md:h-64",
    tags: ["Industrial Structures", "Steel Structures", "Platform Structures"],
  },
  {
    id: 2,
    title: "PEB Construction",
    description:
      "Pre-engineered factory buildings, warehouses, and industrial sheds delivered turnkey.",
    image: "/assets/images/jigtelen/jigtelen_rocket_gen_img_11618252d-_4.png",
    alt: "Pre-engineered building construction with steel frame and corrugated sheets in daylight",
    spanClass: "lg:col-span-1",
    imageHeight: "h-48",
    tags: ["Factory Buildings", "Warehouses", "Industrial Sheds"],
  },
  {
    id: 3,
    title: "Pipe Handling Systems",
    description:
      "Custom steel pipe storage racks, conveyors, pullers, and rotating roller tables for pipe mills.",
    image: "/assets/images/jigtelen/jigtelen_pipe_conveyor_roller-1781_5.webp",
    alt: "Steel pipe conveyor roller system in industrial manufacturing facility",
    spanClass: "lg:col-span-1",
    imageHeight: "h-48",
    tags: ["Pipe Conveyors", "Pipe Rotators", "Roller Tables"],
  },
  {
    id: 4,
    title: "Precision Machining",
    description:
      "CNC turning, milling, boring, and precision component manufacturing for critical applications.",
    image: "/assets/images/jigtelen/jigtelen_Precision_Machining-17812_6.jpeg",
    alt: "CNC precision machining lathe turning metal component in bright clean workshop",
    spanClass: "lg:col-span-1",
    imageHeight: "h-48",
    tags: ["CNC Turning", "Milling", "Boring"],
  },
  {
    id: 5,
    title: "Pressure Vessel Components",
    description:
      "Baffle plates, tube sheets, heat exchanger components, and precision vessel parts.",
    image: "/assets/images/jigtelen/jigtelen_rocket_gen_img_12f370857-_7.png",
    alt: "Industrial pressure vessel and heat exchanger components in manufacturing plant bright environment",
    spanClass: "lg:col-span-1",
    imageHeight: "h-48",
    tags: ["Tube Sheets", "Baffle Plates", "Vessel Components"],
  },
  {
    id: 6,
    title: "Conveyor Systems",
    description:
      "Industrial roller conveyors, pipe conveyors, and complete material handling systems.",
    image: "/assets/images/jigtelen/jigtelen_pipe_conveyor_roller_1-17_8.jpeg",
    alt: "Industrial conveyor roller system with steel components in well-lit factory",
    spanClass: "lg:col-span-3",
    imageHeight: "h-48 md:h-56",
    tags: ["Roller Conveyors", "Material Handling", "Pipe Conveyors"],
  },
];

export default function ServicesSection() {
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

  return (
    <section className="py-20 bg-card/30 relative overflow-hidden" id="services">
      <div className="absolute inset-0 noise-overlay opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 blob-secondary animate-blob-float-delayed opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-accent text-xs font-bold uppercase tracking-widest">
              Our Capabilities
            </span>
            <h2 className="text-section-title font-extrabold text-foreground mt-2">
              Industrial Services &amp; Solutions
            </h2>
            <div className="accent-line mt-3" />
          </div>
          <a
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 glass-card-light rounded-xl text-foreground font-semibold hover:border-accent/40 transition-all text-sm"
            href="#contact"
            onClick={scrollToContact}
          >
            View All Services
            <svg
              className="w-4 h-4 text-accent"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M17 8l4 4m0 0l-4 4m4-4H3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicesData.map((svc) => (
            <div
              key={svc.id}
              className={`service-reveal service-card-hover group relative rounded-2xl overflow-hidden glass-card border border-secondary/30 ${svc.spanClass}`}
            >
              <div className={`relative overflow-hidden ${svc.imageHeight}`}>
                <div className="relative w-full h-full">
                  <Image
                    alt={svc.alt}
                    className="object-cover group-hover:scale-110 transition-transform duration-700 bg-gray-900"
                    fill
                    src={svc.image}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="absolute inset-0 industry-card-scrim" />
                <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-500" />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {svc.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {svc.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {svc.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md font-medium border border-accent/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-foreground transition-colors"
                  href="#contact"
                  onClick={scrollToContact}
                >
                  Explore Service
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
