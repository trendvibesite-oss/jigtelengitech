"use client";

import React from "react";

export default function CtaBanner() {
  return (
    <section
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #F9A8C9 0%, #FDE8F0 40%, #B2EBE9 70%, #4ECDC4 100%)",
      }}
    >
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-white/20 blur-3xl pointer-events-none blob-1" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/15 blur-3xl pointer-events-none blob-2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
        <div className="text-5xl mb-6 animate-float-y reveal active">👶</div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight drop-shadow-sm reveal active delay-100">
          Capture Your Baby&apos;s
          <br />
          Precious Moments Forever
        </h2>

        <p className="text-white/90 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed reveal active delay-200">
          These fleeting moments won&apos;t wait. Book your session today and let us create art from your most cherished memories.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center reveal active delay-300">
          <a
            className="flex items-center justify-center gap-2 bg-white text-primary-foreground px-8 py-4 rounded-full font-bold text-base hover:scale-105 hover:shadow-xl hover:shadow-pink-300/40 transition-all duration-300"
            href="#contact"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            Book Photoshoot
          </a>

          <a
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-base hover:scale-105 hover:shadow-xl hover:shadow-green-300/40 transition-all duration-300"
            href="https://wa.me/918758920027?text=Hi%2C%20I%20want%20to%20book%20a%20photoshoot%20at%20Little%20Tots%20Photography"
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12.004 2.003C6.476 2.003 2 6.479 2 12.007c0 1.77.463 3.433 1.268 4.877L2.005 22l5.276-1.383A9.955 9.955 0 0012.004 22c5.528 0 10.004-4.476 10.004-10.004s-4.476-9.993-10.004-9.993zm0 18.19a8.175 8.175 0 01-4.169-1.138l-.299-.177-3.132.821.835-3.046-.195-.311a8.188 8.188 0 01-1.255-4.34c0-4.525 3.68-8.205 8.204-8.205 4.525 0 8.205 3.68 8.205 8.205.001 4.524-3.679 8.191-8.194 8.191z" />
            </svg>
            WhatsApp Now
          </a>
        </div>

        <p className="text-white/70 text-sm mt-8 reveal active delay-400">
          📍 Kudasan, Gandhinagar · 📞 8758920027 · ⏰ Mon–Sat: 10AM–6PM
        </p>
      </div>
    </section>
  );
}
