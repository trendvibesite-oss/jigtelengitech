import { services } from "@/data/content";

export default function Services() {
  const renderIcon = (id: string) => {
    switch (id) {
      case "canvas":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            width={28}
            height={28}
            className="text-accent"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
        );
      case "lamination":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            width={28}
            height={28}
            className="text-accent"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
            />
          </svg>
        );
      case "led":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            width={28}
            height={28}
            className="text-accent"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"
            />
          </svg>
        );
      case "acrylic":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            width={28}
            height={28}
            className="text-accent"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 7.5-2.25-1.313M21 7.5v2.25m0-2.25-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3 2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75 2.25-1.313M12 21.75V19.5m0 2.25-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25"
            />
          </svg>
        );
      case "custom":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            width={28}
            height={28}
            className="text-accent"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42"
            />
          </svg>
        );
    }
  };

  return (
    <section id="services" className="py-20 bg-background" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="reveal active inline-flex items-center gap-2 mb-4">
            <span
              className="text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(212,135,10,0.12)",
                color: "#f0c060",
                border: "1px solid rgba(212,135,10,0.3)",
              }}
            >
              What We Offer
            </span>
          </div>
          <h2
            id="services-heading"
            className="reveal active delay-100 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4"
          >
            Premium Framing Services in
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #d4870a, #f0c060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Gandhinagar
            </span>
          </h2>
          <p className="reveal active delay-200 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            From canvas photo framing to LED light frames — we bring your memories to life with
            premium craftsmanship and affordable pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((item, idx) => (
            <div
              key={item.id}
              className={`reveal active delay-${idx * 100 + 200} service-card rounded-3xl p-7 flex flex-col gap-5 ${
                item.featured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(212,135,10,0.15)",
                    border: "1px solid rgba(212,135,10,0.35)",
                  }}
                >
                  {renderIcon(item.id)}
                </div>
                <span
                  className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full shrink-0"
                  style={{
                    background: item.featured
                      ? "rgba(212,135,10,0.15)"
                      : "rgba(212,135,10,0.12)",
                    color: "#f0c060",
                  }}
                >
                  {item.badge}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                  {item.subtitle}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              <a
                href="tel:8733081415"
                className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-foreground transition-colors"
              >
                Get Quote{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  width={16}
                  height={16}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
