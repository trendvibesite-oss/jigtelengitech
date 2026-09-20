"use client";

import React from "react";
import Image from "next/image";

export default function About() {
  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden relative" id="about">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-secondary/8 blur-3xl pointer-events-none blob-2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photos side */}
          <div className="relative reveal-scale active">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden aspect-[3/4] relative">
                <Image
                  src="/assets/images/littletots/littletots_img_22_151409031949.jpg"
                  alt="Baby photography session in Little Tots studio, soft pink backdrop, smiling infant"
                  fill
                  className="object-cover bg-gray-200"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="rounded-3xl overflow-hidden aspect-square relative">
                  <Image
                    src="/assets/images/littletots/littletots_img_23_164130615695.jpg"
                    alt="Professional photographer setting up baby props in warm studio environment"
                    fill
                    className="object-cover bg-gray-200"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                <div className="pastel-card-bg rounded-3xl p-5 border border-primary/20 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold gradient-text">
                      500+
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      Happy Families
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold gradient-text">
                      4.9★
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      Google Rating
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Est. 2016 Badge */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-primary/20 flex items-center gap-2 animate-float-y">
              <span className="text-2xl">📸</span>
              <div>
                <p className="text-xs font-bold text-foreground">Est. 2016</p>
                <p className="text-xs text-muted-foreground">Gandhinagar</p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 reveal active delay-200">
            <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-xs font-bold text-accent-foreground tracking-widest uppercase">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
              Capturing Love,
              <br />
              <span className="gradient-text">One Click at a Time</span>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Little Tots Photography is a trusted photography studio in Gandhinagar specializing in newborn baby, kids, maternity, and family photography. We capture your most precious moments with creativity, care, and love.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Located in the heart of Kudasan, our studio is designed to make every baby comfortable and every parent at ease. From the first tender days of newborn life to the joyful chaos of family portraits, we document it all with artistry and warmth.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <span>💛</span>
                <span>Created with Love</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <span>🛡️</span>
                <span>Baby-Safe Studio</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <span>🎨</span>
                <span>Artistic Vision</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <span>⭐</span>
                <span>4.9★ Trusted</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center rounded-full overflow-hidden w-9 h-9 relative border border-border">
                  <Image
                    src="/assets/images/littletots/littletots_logo.png"
                    alt="Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    Little Tots Photography
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Kudasan, Gandhinagar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
