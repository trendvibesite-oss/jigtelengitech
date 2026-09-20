"use client";

import React from "react";

export default function WhatsAppFloat() {
  return (
    <aside aria-label="Quick contact" className="whatsapp-float">
      <a
        href="https://wa.me/918758920027?text=Hi%2C%20I%20want%20to%20book%20a%20photoshoot%20at%20Little%20Tots%20Photography"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Little Tots Photography on WhatsApp"
        className="relative group flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-xl hover:scale-110 transition-transform duration-300"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring pointer-events-none" />
        <svg className="w-7 h-7 relative z-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12.004 2.003C6.476 2.003 2 6.479 2 12.007c0 1.77.463 3.433 1.268 4.877L2.005 22l5.276-1.383A9.955 9.955 0 0012.004 22c5.528 0 10.004-4.476 10.004-10.004s-4.476-9.993-10.004-9.993zm0 18.19a8.175 8.175 0 01-4.169-1.138l-.299-.177-3.132.821.835-3.046-.195-.311a8.188 8.188 0 01-1.255-4.34c0-4.525 3.68-8.205 8.204-8.205 4.525 0 8.205 3.68 8.205 8.205.001 4.524-3.679 8.191-8.194 8.191z" />
        </svg>
      </a>
    </aside>
  );
}
