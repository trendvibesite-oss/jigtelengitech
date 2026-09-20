"use client";

import React from "react";
import Image from "next/image";

interface Review {
  id: number;
  name: string;
  location: string;
  tag: string;
  avatar: string;
  quote: string;
  delay: string;
}

const reviewsData: Review[] = [
  {
    id: 1,
    name: "Priya Patel",
    location: "Kudasan, Gandhinagar",
    tag: "Newborn Session",
    avatar: "/assets/images/littletots/littletots_avatar_18.png",
    quote:
      "Absolutely magical experience! The team made my newborn's first photoshoot so comfortable and stress-free. The photos came out like fairy tales. Every parent in Gandhinagar should visit Little Tots!",
    delay: "0ms",
  },
  {
    id: 2,
    name: "Ravi & Meera Shah",
    location: "Sector 7, Gandhinagar",
    tag: "Family Portrait",
    avatar: "/assets/images/littletots/littletots_avatar_19.png",
    quote:
      "We booked the family portrait session for our 3-year-old's birthday. The patience and creativity of the photographer was incredible. Our daughter was shy at first but they made it so fun! Photos are stunning.",
    delay: "100ms",
  },
  {
    id: 3,
    name: "Ananya Joshi",
    location: "Sargasan, Gandhinagar",
    tag: "Maternity Shoot",
    avatar: "/assets/images/littletots/littletots_avatar_20.png",
    quote:
      "My maternity shoot was a dream come true. The studio is so well-equipped and the photographer knew exactly how to make me feel beautiful and confident. The golden hour setup was breathtaking.",
    delay: "0ms",
  },
  {
    id: 4,
    name: "Deepak & Kavita Mehta",
    location: "Chandkheda, Ahmedabad",
    tag: "Baby Session",
    avatar: "/assets/images/littletots/littletots_avatar_21.png",
    quote:
      "Came all the way from Ahmedabad and it was 100% worth it. Professional, caring, and incredibly talented. The props and setups were gorgeous. Our baby looked like a little angel in every shot!",
    delay: "100ms",
  },
];

export default function Reviews() {
  const renderStars = () => (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 star-filled"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );

  return (
    <section className="py-20 lg:py-28 bg-accent/30 overflow-hidden relative" id="reviews">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-14 reveal active">
          <span className="inline-block px-4 py-1.5 bg-white rounded-full text-xs font-bold text-accent-foreground tracking-widest uppercase mb-4 shadow-sm">
            Google Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            What Parents{" "}
            <span className="gradient-text">Say About Us</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mb-3">
            {renderStars()}
            <span className="text-2xl font-extrabold text-foreground">4.9</span>
            <span className="text-sm text-muted-foreground">
              on Google · 200+ Reviews
            </span>
          </div>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Trusted by hundreds of families across Gandhinagar for baby, maternity, and family photography.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {reviewsData.map((rev) => (
            <div
              key={rev.id}
              className="bg-card rounded-3xl p-6 sm:p-8 border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-pink-50/80 transition-all duration-500 hover:-translate-y-1 reveal active"
              style={{ transitionDelay: rev.delay }}
            >
              <div className="text-4xl text-primary/30 font-serif leading-none mb-4">
                “
              </div>
              <p className="text-sm sm:text-base text-foreground leading-relaxed mb-6 italic">
                {rev.quote}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-primary/20 flex-shrink-0 relative">
                    <Image
                      src={rev.avatar}
                      alt={`Profile photo of ${rev.name}, customer at Little Tots Photography`}
                      fill
                      className="object-cover bg-gray-200"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {rev.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {rev.location}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {renderStars()}
                  <span className="text-xs font-medium text-secondary bg-secondary/10 px-2.5 py-0.5 rounded-full">
                    {rev.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 reveal active delay-200">
          <a
            className="inline-flex items-center gap-3 bg-white border border-border rounded-full px-6 py-3 text-sm font-semibold text-foreground hover:shadow-md hover:border-primary/40 transition-all duration-300"
            href="https://g.page/r/littletots"
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            See All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
