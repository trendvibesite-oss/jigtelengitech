"use client";

import React from "react";

export default function MobileStickyBar() {
  return (
    <div className="mobile-sticky-bar fixed bottom-0 left-0 right-0 z-[150] flex md:hidden bg-white/95 backdrop-blur-md border-t border-border shadow-lg">
      <a
        href="tel:8758920027"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 text-foreground py-3 text-xs font-bold border-r border-border hover:bg-accent/40 transition-colors"
      >
        <svg
          className="w-5 h-5 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
        Call
      </a>

      <a
        href="https://wa.me/918758920027?text=Hi%2C%20I%20want%20to%20book%20a%20photoshoot"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 bg-[#25D366] text-white py-3 text-xs font-bold hover:brightness-105 transition-all"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12.004 2.003C6.476 2.003 2 6.479 2 12.007c0 1.77.463 3.433 1.268 4.877L2.005 22l5.276-1.383A9.955 9.955 0 0012.004 22c5.528 0 10.004-4.476 10.004-10.004s-4.476-9.993-10.004-9.993zm0 18.19a8.175 8.175 0 01-4.169-1.138l-.299-.177-3.132.821.835-3.046-.195-.311a8.188 8.188 0 01-1.255-4.34c0-4.525 3.68-8.205 8.204-8.205 4.525 0 8.205 3.68 8.205 8.205.001 4.524-3.679 8.191-8.194 8.191z" />
        </svg>
        WhatsApp
      </a>

      <a
        href="#contact"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 bg-primary text-primary-foreground py-3 text-xs font-bold hover:brightness-105 transition-all"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        Book
      </a>
    </div>
  );
}
