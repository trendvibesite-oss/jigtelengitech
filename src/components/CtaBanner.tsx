export default function CtaBanner() {
  return (
    <section aria-label="Call to action section" className="py-20 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #1a1008 0%, #2a1a08 50%, #1a1008 100%)",
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #d4870a 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, #f0c060 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="reveal active inline-flex items-center gap-2 mb-6">
          <span
            className="text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full"
            style={{
              background: "rgba(212,135,10,0.12)",
              color: "#f0c060",
              border: "1px solid rgba(212,135,10,0.3)",
            }}
          >
            Get Started Today
          </span>
        </div>
        <h2 className="reveal active delay-100 text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Turn Your Memories into
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #d4870a, #f0c060)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Beautiful Frames
          </span>
        </h2>
        <p className="reveal active delay-200 text-foreground/70 text-lg mb-10 max-w-2xl mx-auto">
          Visit us at Radhe Arcade, Kudasan or call now. All type photo framing
          and printing work in Gandhinagar — delivered fast and crafted with
          love.
        </p>

        <div className="reveal active delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:8733081415"
            className="btn-gold flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-bold w-full sm:w-auto justify-center min-h-[52px]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              width={20}
              height={20}
            >
              <path
                fillRule="evenodd"
                d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                clipRule="evenodd"
              />
            </svg>
            Call: 87330 81415
          </a>
          <a
            href="https://wa.me/918733081415?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20photo%20framing%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-white w-full sm:w-auto justify-center min-h-[52px] transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #25D366, #128C7E)",
              boxShadow: "0 4px 24px rgba(37,211,102,0.35)",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
