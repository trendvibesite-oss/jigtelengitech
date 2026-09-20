"use client";

import { useState } from "react";

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    eventDate: "",
    venue: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section
      id="booking"
      className="py-24 lg:py-32 px-6 noise-overlay relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #1A1614 0%, #2C2520 50%, #1A1614 100%)",
      }}
    >
      {/* Ambient background glows */}
      <div
        className="absolute top-1/3 left-1/4 w-80 h-80 pointer-events-none"
        style={{
          background: "rgba(201,169,110,0.05)",
          filter: "blur(100px)",
          borderRadius: "50%",
        }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 pointer-events-none"
        style={{
          background: "rgba(201,169,110,0.04)",
          filter: "blur(100px)",
          borderRadius: "50%",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="text-gold text-xs font-medium tracking-luxury uppercase">
              Book Your Date
            </span>
            <div className="gold-line" />
          </div>
          <h2
            className="font-display font-light text-ivory leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Let&apos;s Begin Your
            <br />
            <span className="italic text-gold/80">Love Story</span>
          </h2>
          <p className="text-ivory/50 font-light mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Share your wedding details and we&apos;ll get back to you within 24 hours with a personalised quote.
          </p>
        </div>

        {/* 2-Column Booking Layout (3 cols + 2 cols on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left Column: Booking Form */}
          <div className="reveal-left lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="p-8 lg:p-10 rounded-3xl"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,169,110,0.12)",
              }}
            >
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto text-gold"
                    style={{
                      background: "rgba(201,169,110,0.15)",
                      border: "1px solid rgba(201,169,110,0.3)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-8 h-8"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-ivory">
                    Inquiry Received
                  </h3>
                  <p className="text-ivory/60 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to Kumar Photo Zone. We have received your details and will contact you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        eventType: "",
                        eventDate: "",
                        venue: "",
                        message: "",
                      });
                    }}
                    className="mt-6 px-6 py-2.5 text-xs uppercase tracking-luxury rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-charcoal transition-all"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-ivory/50 text-xs uppercase tracking-luxury mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Priya Patel"
                        className="form-input w-full px-4 py-3 rounded-xl text-sm font-light"
                      />
                    </div>
                    <div>
                      <label className="block text-ivory/50 text-xs uppercase tracking-luxury mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 00000"
                        className="form-input w-full px-4 py-3 rounded-xl text-sm font-light"
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block text-ivory/50 text-xs uppercase tracking-luxury mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="priya@email.com"
                      className="form-input w-full px-4 py-3 rounded-xl text-sm font-light"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-ivory/50 text-xs uppercase tracking-luxury mb-2">
                        Service Required *
                      </label>
                      <select
                        name="eventType"
                        required
                        value={formData.eventType}
                        onChange={handleChange}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm font-light appearance-none cursor-pointer"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23C9A96E' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 16px center",
                        }}
                      >
                        <option value="" style={{ background: "#2C2520" }}>
                          Select service
                        </option>
                        <option
                          value="Wedding Photography"
                          style={{ background: "#2C2520" }}
                        >
                          Wedding Photography
                        </option>
                        <option
                          value="Pre-Wedding Shoot"
                          style={{ background: "#2C2520" }}
                        >
                          Pre-Wedding Shoot
                        </option>
                        <option
                          value="Wedding Cinematography"
                          style={{ background: "#2C2520" }}
                        >
                          Wedding Cinematography
                        </option>
                        <option
                          value="Videography"
                          style={{ background: "#2C2520" }}
                        >
                          Videography
                        </option>
                        <option
                          value="Album Designing"
                          style={{ background: "#2C2520" }}
                        >
                          Album Designing
                        </option>
                        <option
                          value="Video Editing"
                          style={{ background: "#2C2520" }}
                        >
                          Video Editing
                        </option>
                        <option
                          value="Photo Framing"
                          style={{ background: "#2C2520" }}
                        >
                          Photo Framing
                        </option>
                        <option
                          value="Full Wedding Package"
                          style={{ background: "#2C2520" }}
                        >
                          Full Wedding Package
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-ivory/50 text-xs uppercase tracking-luxury mb-2">
                        Event Date
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm font-light"
                        style={{ colorScheme: "dark" }}
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block text-ivory/50 text-xs uppercase tracking-luxury mb-2">
                      Venue / City
                    </label>
                    <input
                      type="text"
                      name="venue"
                      value={formData.venue}
                      onChange={handleChange}
                      placeholder="Gandhinagar, Gujarat"
                      className="form-input w-full px-4 py-3 rounded-xl text-sm font-light"
                    />
                  </div>

                  <div className="mb-8">
                    <label className="block text-ivory/50 text-xs uppercase tracking-luxury mb-2">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your wedding — functions, guest count, any special requirements..."
                      className="form-input w-full px-4 py-3 rounded-xl text-sm font-light resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 text-sm font-semibold tracking-wide uppercase rounded-xl transition-all duration-300 hover:shadow-gold-md hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(135deg, #A07840 0%, #C9A96E 50%, #E8C87A 100%)",
                      color: "#1A1614",
                    }}
                  >
                    {loading ? "Sending..." : "Send Inquiry"}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-4 h-4"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Right Column: Quick Contact & Studio Info */}
          <div className="reveal-right lg:col-span-2 flex flex-col gap-6">
            {/* Quick Contact Links */}
            <div>
              <p className="text-ivory/40 text-xs uppercase tracking-luxury mb-4">
                Quick Contact
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/kumarphotozone"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card flex items-center gap-4 p-4 rounded-xl group"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(201,169,110,0.12)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #833AB4, #FD1D1D, #F77737)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="w-4 h-4"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-ivory text-sm font-medium mb-0.5">
                      Message on Instagram
                    </div>
                    <div className="text-ivory/40 text-xs font-light">
                      @kumarphotozone
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C9A96E"
                    strokeWidth="1.5"
                    className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>

                <a
                  href="https://www.facebook.com/kumarphotozone"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card flex items-center gap-4 p-4 rounded-xl group"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(201,169,110,0.12)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
                    style={{
                      background: "linear-gradient(135deg, #1877F2, #0C5FBF)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="w-4 h-4"
                    >
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-ivory text-sm font-medium mb-0.5">
                      Visit Facebook Page
                    </div>
                    <div className="text-ivory/40 text-xs font-light">
                      Kumar Photo Zone
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C9A96E"
                    strokeWidth="1.5"
                    className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>

                <a
                  href="https://kumarphotozone.blogspot.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card flex items-center gap-4 p-4 rounded-xl group"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(201,169,110,0.12)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
                    style={{
                      background: "linear-gradient(135deg, #FF6B35, #E84B0A)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="w-4 h-4"
                    >
                      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-ivory text-sm font-medium mb-0.5">
                      Read Our Blog
                    </div>
                    <div className="text-ivory/40 text-xs font-light">
                      kumarphotozone.blogspot.com
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C9A96E"
                    strokeWidth="1.5"
                    className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Studio Info Card */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "rgba(201,169,110,0.06)",
                border: "1px solid rgba(201,169,110,0.15)",
              }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-gold mt-0.5"
                  style={{ background: "rgba(201,169,110,0.12)" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="w-3.5 h-3.5"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="text-ivory text-sm font-medium mb-0.5">
                    Studio Location
                  </div>
                  <div className="text-ivory/50 text-xs font-light leading-relaxed">
                    Gandhinagar, Gujarat, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-gold mt-0.5"
                  style={{ background: "rgba(201,169,110,0.12)" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="w-3.5 h-3.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div className="text-ivory text-sm font-medium mb-0.5">
                    Response Time
                  </div>
                  <div className="text-ivory/50 text-xs font-light">
                    Within 24 hours
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-gold mt-0.5"
                  style={{ background: "rgba(201,169,110,0.12)" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="w-3.5 h-3.5"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63 19.79 19.79 0 01.07 1a2 2 0 012-2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 6a16 16 0 006 6l.38-.38a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14h0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-ivory text-sm font-medium mb-0.5">
                    Coverage Areas
                  </div>
                  <div className="text-ivory/50 text-xs font-light">
                    Gandhinagar, Ahmedabad, and across Gujarat
                  </div>
                </div>
              </div>
            </div>

            {/* Couple Avatars Proof Card */}
            <div
              className="flex items-center gap-3 px-5 py-4 rounded-xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(201,169,110,0.1)",
              }}
            >
              <div className="flex -space-x-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-ivory flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #A07840, #C9A96E)",
                    border: "2px solid #1A1614",
                  }}
                >
                  PM
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-ivory flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #A07840, #C9A96E)",
                    border: "2px solid #1A1614",
                  }}
                >
                  NS
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-ivory flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #A07840, #C9A96E)",
                    border: "2px solid #1A1614",
                  }}
                >
                  KD
                </div>
              </div>
              <div>
                <div className="text-ivory text-xs font-medium">
                  1,200+ Happy Couples
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      viewBox="0 0 24 24"
                      fill="#C9A96E"
                      stroke="#C9A96E"
                      strokeWidth="1"
                      className="w-2.5 h-2.5"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                  <span className="text-ivory/40 text-xs ml-1">5.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA bar for Mobile */}
      <div className="sticky-cta md:hidden">
        <a
          href="#booking"
          className="block w-full text-center py-3.5 text-sm font-semibold tracking-wide uppercase rounded-xl"
          style={{
            background:
              "linear-gradient(135deg, #A07840 0%, #C9A96E 50%, #E8C87A 100%)",
            color: "#1A1614",
          }}
        >
          Book Your Wedding Date
        </a>
      </div>
    </section>
  );
}
