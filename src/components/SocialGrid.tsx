import Image from "next/image";

const instagramPosts = [
  {
    id: 1,
    src: "/assets/images/kpz/kpz_social_1.jpg",
    alt: "Wedding ceremony candid moment, warm indoor lighting, emotional family, dark atmospheric venue",
  },
  {
    id: 2,
    src: "/assets/images/kpz/kpz_social_2.jpg",
    alt: "Indian bride portrait close-up, red bridal lehenga, golden jewelry, dim candlelit backdrop",
  },
  {
    id: 3,
    src: "/assets/images/kpz/kpz_social_3.jpg",
    alt: "Couple romantic sunset outdoor, silhouette embrace, golden hour haze, dark warm tones",
  },
  {
    id: 4,
    src: "/assets/images/kpz/kpz_social_4.png",
    alt: "Pre-wedding heritage location shoot, Rajasthani fort, warm morning light, cinematic mood, dark stone walls",
  },
  {
    id: 5,
    src: "/assets/images/kpz/kpz_social_5.jpg",
    alt: "Groom in white sherwani outdoor wedding, bokeh fairy lights, dim atmospheric background",
  },
  {
    id: 6,
    src: "/assets/images/kpz/kpz_social_6.png",
    alt: "Wedding reception hall cinematic view, dramatic overhead lights, dark atmospheric venue, guests dancing",
  },
];

export default function SocialGrid() {
  return (
    <section className="py-24 lg:py-32 px-6 bg-charcoal noise-overlay relative overflow-hidden">
      {/* Background Soft Gold Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
        style={{
          background: "rgba(201,169,110,0.04)",
          filter: "blur(100px)",
          borderRadius: "50%",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="text-gold text-xs font-medium tracking-luxury uppercase">
              Follow Our Journey
            </span>
            <div className="gold-line" />
          </div>
          <h2
            className="font-display font-light text-ivory leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Stay Connected
            <br />
            <span className="italic text-ivory/50">on Social Media</span>
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: 6-Photo Instagram Grid */}
          <div className="reveal-left">
            <p className="text-ivory/50 text-sm font-light mb-6">
              Latest from Instagram
            </p>
            <div className="grid grid-cols-3 gap-2">
              {instagramPosts.map((post) => (
                <a
                  key={post.id}
                  href="https://www.instagram.com/kumarphotozone"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-square rounded-xl overflow-hidden img-zoom group"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={post.src}
                      alt={post.alt}
                      fill
                      className="object-cover bg-gray-200"
                    />
                  </div>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{ background: "rgba(26,22,20,0.6)" }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.5"
                      className="w-5 h-5"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Social Channels Cards */}
          <div className="reveal-right flex flex-col gap-4">
            {/* Instagram Card */}
            <a
              href="https://www.instagram.com/kumarphotozone"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card p-6 rounded-2xl flex items-start gap-5 group"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,169,110,0.12)",
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-6 h-6"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-ivory font-medium text-sm">
                    Instagram
                  </span>
                  <span className="text-gold text-xs font-light">
                    5K+ Followers
                  </span>
                </div>
                <div className="text-ivory/40 text-xs font-light mb-2">
                  @kumarphotozone
                </div>
                <p className="text-ivory/60 text-xs font-light leading-relaxed">
                  Follow for daily wedding reels, pre-wedding shoots, and behind-the-scenes moments.
                </p>
              </div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A96E"
                strokeWidth="1.5"
                className="w-4 h-4 flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            {/* Facebook Card */}
            <a
              href="https://www.facebook.com/kumarphotozone"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card p-6 rounded-2xl flex items-start gap-5 group"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,169,110,0.12)",
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white bg-gradient-to-br from-[#1877F2] to-[#0C5FBF]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-6 h-6"
                >
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-ivory font-medium text-sm">
                    Facebook
                  </span>
                  <span className="text-gold text-xs font-light">
                    3K+ Followers
                  </span>
                </div>
                <div className="text-ivory/40 text-xs font-light mb-2">
                  Kumar Photo Zone
                </div>
                <p className="text-ivory/60 text-xs font-light leading-relaxed">
                  Like our page for album designs, video editing showcases, and special offers.
                </p>
              </div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A96E"
                strokeWidth="1.5"
                className="w-4 h-4 flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            {/* Blog Card */}
            <a
              href="https://kumarphotozone.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card p-6 rounded-2xl flex items-start gap-5 group"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,169,110,0.12)",
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white bg-gradient-to-br from-[#FF6B35] to-[#E84B0A]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-6 h-6"
                >
                  <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-ivory font-medium text-sm">
                    Blog
                  </span>
                  <span className="text-gold text-xs font-light">
                    Regular Updates
                  </span>
                </div>
                <div className="text-ivory/40 text-xs font-light mb-2">
                  kumarphotozone.blogspot.com
                </div>
                <p className="text-ivory/60 text-xs font-light leading-relaxed">
                  Read wedding tips, behind-the-scenes stories, and photography guides.
                </p>
              </div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A96E"
                strokeWidth="1.5"
                className="w-4 h-4 flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            {/* Contact on Instagram Button */}
            <a
              href="https://www.instagram.com/kumarphotozone"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wide uppercase rounded-full transition-all duration-300 hover:shadow-gold-md hover:-translate-y-0.5"
              style={{
                background:
                  "linear-gradient(135deg, #A07840 0%, #C9A96E 50%, #E8C87A 100%)",
                color: "#1A1614",
              }}
            >
              Contact on Instagram
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-3.5 h-3.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
