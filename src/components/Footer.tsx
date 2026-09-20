import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-gold/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mb-12">
          {/* Brand Col */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center">
                <Image
                  src="/assets/images/app_logo.png"
                  alt="Kumar Photo Zone Logo"
                  width={40}
                  height={40}
                  className="flex-shrink-0 bg-transparent"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base font-medium text-ivory tracking-luxury uppercase leading-none">
                  Kumar
                </span>
                <span className="font-display text-xs font-light text-ivory/50 tracking-luxury uppercase leading-none mt-1">
                  Photo Zone
                </span>
              </div>
            </div>
            <p className="text-ivory/40 text-sm font-light leading-relaxed">
              Capturing timeless wedding stories with candid emotion, cinematic style, and elegant visual storytelling.
            </p>
            <p className="text-ivory/30 text-xs mt-3 font-light">
              Gandhinagar, Gujarat, India
            </p>
          </div>

          {/* Links Col */}
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <p className="text-gold/60 text-xs uppercase tracking-luxury mb-4 font-medium">
                Navigate
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="#about"
                  className="text-ivory/50 text-sm font-light hover:text-gold transition-colors duration-300"
                >
                  About
                </a>
                <a
                  href="#services"
                  className="text-ivory/50 text-sm font-light hover:text-gold transition-colors duration-300"
                >
                  Services
                </a>
                <a
                  href="#portfolio"
                  className="text-ivory/50 text-sm font-light hover:text-gold transition-colors duration-300"
                >
                  Portfolio
                </a>
                <a
                  href="#booking"
                  className="text-ivory/50 text-sm font-light hover:text-gold transition-colors duration-300"
                >
                  Contact
                </a>
              </div>
            </div>

            <div>
              <p className="text-gold/60 text-xs uppercase tracking-luxury mb-4 font-medium">
                Connect
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/kumarphotozone"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/50 text-sm font-light hover:text-gold transition-colors duration-300"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/kumarphotozone"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/50 text-sm font-light hover:text-gold transition-colors duration-300"
                >
                  Facebook
                </a>
                <a
                  href="https://kumarphotozone.blogspot.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/50 text-sm font-light hover:text-gold transition-colors duration-300"
                >
                  Blog
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="section-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ivory/30 text-xs font-light">
            © 2026 Kumar Photo Zone. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-ivory/30 text-xs font-light hover:text-ivory/60 transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-ivory/30 text-xs font-light hover:text-ivory/60 transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
