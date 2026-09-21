"use client";

import React from "react";
import Image from "next/image";

interface IndustryItem {
  id: number;
  name: string;
  image: string;
  alt: string;
  staggerClass?: string;
}

const industriesData: IndustryItem[] = [
  {
    id: 1,
    name: "Steel Industry",
    image: "/assets/images/jigtelen/jigtelen_rocket_gen_img_13b59ecfe-_9.png",
    alt: "Steel manufacturing plant with molten metal and industrial cranes in dark atmospheric setting",
  },
  {
    id: 2,
    name: "Cement Industry",
    image: "/assets/images/jigtelen/jigtelen_photo-1699418970152-9ffd4_10.jpg",
    alt: "Cement plant with large silos and industrial structures in bright daylight",
    staggerClass: "md:mt-8",
  },
  {
    id: 3,
    name: "Power Plants",
    image: "/assets/images/jigtelen/jigtelen_photo-1707387066870-d2702_11.jpg",
    alt: "Power plant with cooling towers and electricity generation equipment in clear sky",
  },
  {
    id: 4,
    name: "Oil & Gas",
    image: "/assets/images/jigtelen/jigtelen_rocket_gen_img_196e80a8c-_12.png",
    alt: "Oil refinery with pipelines and towers at sunset with warm golden light",
    staggerClass: "md:mt-8",
  },
  {
    id: 5,
    name: "Mining",
    image: "/assets/images/jigtelen/jigtelen_rocket_gen_img_1b8b3289c-_13.png",
    alt: "Open pit mine with heavy excavation equipment and trucks in bright daylight",
  },
  {
    id: 6,
    name: "Renewable Energy",
    image: "/assets/images/jigtelen/jigtelen_photo-1685905735726-a38c2_14.jpg",
    alt: "Wind turbines in green field with blue sky and white clouds on sunny day",
    staggerClass: "md:mt-8",
  },
  {
    id: 7,
    name: "Infrastructure",
    image: "/assets/images/jigtelen/jigtelen_rocket_gen_img_1621b3092-_15.png",
    alt: "Large bridge construction with steel structures and cranes in clear daylight",
  },
  {
    id: 8,
    name: "Paper & Pulp",
    image: "/assets/images/jigtelen/jigtelen_photo-1567622541314-f9c79_16.jpg",
    alt: "Paper manufacturing mill with large industrial rollers and machinery in bright factory",
    staggerClass: "md:mt-8",
  },
];

export default function IndustriesSection() {
  return (
    <section className="py-20 relative overflow-hidden" id="industries">
      <div className="absolute inset-0 noise-overlay opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blob-secondary opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-accent text-xs font-bold uppercase tracking-widest">
            Industry Verticals
          </span>
          <h2 className="text-section-title font-extrabold text-foreground mt-2">
            Industries We Serve
          </h2>
          <div className="accent-line mx-auto mt-3" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Jigtel Engi Tech delivers precision-engineered solutions across India&apos;s most demanding industrial sectors.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {industriesData.map((ind) => (
            <div
              key={ind.id}
              className={`industry-reveal group relative rounded-2xl overflow-hidden glass-card border border-secondary/30 service-card-hover cursor-pointer ${
                ind.staggerClass || ""
              }`}
            >
              <div className="relative h-44 md:h-52 overflow-hidden">
                <div className="relative w-full h-full">
                  <Image
                    alt={ind.alt}
                    className="object-cover group-hover:scale-110 transition-transform duration-700 bg-gray-900"
                    fill
                    src={ind.image}
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="absolute inset-0 industry-card-scrim" />
                <div className="absolute inset-0 bg-secondary/20 group-hover:bg-accent/10 transition-colors duration-500" />
              </div>

              <div className="p-4">
                <h3 className="font-bold text-foreground text-sm group-hover:text-accent transition-colors uppercase tracking-wide">
                  {ind.name}
                </h3>
                <div className="w-6 h-0.5 bg-accent mt-2 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
