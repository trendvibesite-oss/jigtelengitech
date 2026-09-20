"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import SocialGrid from "@/components/SocialGrid";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Also reveal nested reveal items if the parent container intersected
            const nested = entry.target.querySelectorAll(
              ".reveal, .reveal-left, .reveal-right"
            );
            nested.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("visible");
              }, index * 80);
            });
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: "50px 0px 50px 0px",
      }
    );

    const elements = document.querySelectorAll(
      "section, .reveal, .reveal-left, .reveal-right"
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Testimonials />
        <SocialGrid />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
