"use client";

import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending inquiry & open WhatsApp or confirm
    setSubmitted(true);
  };

  return (
    <section className="py-20 lg:py-28 bg-muted overflow-hidden relative" id="contact">
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none blob-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 reveal active">
          <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-xs font-bold text-accent-foreground tracking-widest uppercase mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Book Your{" "}
            <span className="gradient-text">Dream Session</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Ready to create memories? Reach out and we&apos;ll get back to you within a few hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left Column - Contact Details */}
          <div className="space-y-6 reveal active">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                className="flex items-center gap-4 bg-card rounded-2xl p-5 border border-border hover:border-primary/40 hover:shadow-lg hover:shadow-pink-50 transition-all duration-300 group"
                href="tel:8758920027"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <svg
                    aria-hidden="true"
                    className="text-primary"
                    data-slot="icon"
                    fill="none"
                    height="22"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="22"
                  >
                    <path
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-0.5">
                    Call Us
                  </p>
                  <p className="text-sm font-bold text-foreground">8758920027</p>
                  <p className="text-sm font-semibold text-muted-foreground">
                    8160774847
                  </p>
                </div>
              </a>

              <a
                className="flex items-center gap-4 bg-[#25D366]/10 rounded-2xl p-5 border border-[#25D366]/20 hover:border-[#25D366]/50 hover:shadow-lg hover:shadow-green-50 transition-all duration-300 group"
                href="https://wa.me/918758920027?text=Hi%2C%20I%20want%20to%20book%20a%20photoshoot"
                rel="noopener noreferrer"
                target="_blank"
              >
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/15 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12.004 2.003C6.476 2.003 2 6.479 2 12.007c0 1.77.463 3.433 1.268 4.877L2.005 22l5.276-1.383A9.955 9.955 0 0012.004 22c5.528 0 10.004-4.476 10.004-10.004s-4.476-9.993-10.004-9.993zm0 18.19a8.175 8.175 0 01-4.169-1.138l-.299-.177-3.132.821.835-3.046-.195-.311a8.188 8.188 0 01-1.255-4.34c0-4.525 3.68-8.205 8.204-8.205 4.525 0 8.205 3.68 8.205 8.205.001 4.524-3.679 8.191-8.194 8.191z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-0.5">
                    WhatsApp
                  </p>
                  <p className="text-sm font-bold text-foreground">Chat with Us</p>
                  <p className="text-xs text-muted-foreground">Instant reply</p>
                </div>
              </a>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    aria-hidden="true"
                    className="text-secondary"
                    data-slot="icon"
                    fill="none"
                    height="20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="20"
                  >
                    <path
                      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground mb-1">
                    Studio Address
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    C - 09, 10 - Radhe Arcade,
                    <br />
                    Near SBI Bank, Kudasan,
                    <br />
                    Gandhinagar, Gujarat
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    aria-hidden="true"
                    className="text-accent-foreground"
                    data-slot="icon"
                    fill="none"
                    height="20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="20"
                  >
                    <path
                      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground mb-1">
                    Studio Hours
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Mon – Sat: 10:00 AM – 6:00 PM
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Sunday: 11:00 AM – 4:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-border h-48 bg-card flex items-center justify-center">
              <a
                className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors p-4 text-center"
                href="https://maps.google.com/?q=Radhe+Arcade+Kudasan+Gandhinagar"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg
                  aria-hidden="true"
                  className="text-secondary"
                  data-slot="icon"
                  fill="none"
                  height="32"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  width="32"
                >
                  <path
                    d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm font-semibold">
                  View on Google Maps
                </span>
                <span className="text-xs text-muted-foreground">
                  Radhe Arcade, Kudasan, Gandhinagar
                </span>
              </a>
            </div>
          </div>

          {/* Right Column - Enquiry Form */}
          <div className="bg-card rounded-3xl p-7 sm:p-8 border border-border shadow-sm reveal active delay-200">
            <h3 className="text-xl font-extrabold text-foreground mb-6">
              Send an Enquiry
            </h3>

            {submitted ? (
              <div className="p-6 bg-pink-50 rounded-2xl text-center border border-pink-200">
                <span className="text-4xl mb-3 block">🎉</span>
                <h4 className="text-lg font-bold text-foreground mb-2">
                  Thank You, {formData.name || "there"}!
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  We have received your enquiry and our team will get back to you within 2 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-primary underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    name="name"
                    placeholder="e.g. Priya Patel"
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input
                    className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    name="phone"
                    placeholder="e.g. 98765 43210"
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                    Session Type
                  </label>
                  <select
                    className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    name="service"
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="">Select a service...</option>
                    <option value="Newborn Photography">Newborn Photography</option>
                    <option value="Baby Photography">Baby Photography</option>
                    <option value="Kids Photography">Kids Photography</option>
                    <option value="Maternity Photoshoot">Maternity Photoshoot</option>
                    <option value="Family Portrait">Family Portrait</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    name="message"
                    placeholder="Tell us your baby's age, preferred dates, or any questions..."
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-bold text-sm hover:scale-[1.02] hover:shadow-lg hover:shadow-pink-200 transition-all duration-300"
                  type="submit"
                >
                  Send Enquiry 📸
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  We reply within a few hours · No spam ever
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
