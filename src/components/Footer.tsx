import Image from "next/image";
import { navLinks } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-primary border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                <Image
                  src="/assets/images/app_logo.png"
                  alt="Logo"
                  width={32}
                  height={32}
                  className="flex-shrink-0 bg-gray-200 rounded-sm"
                />
              </div>
              <span className="font-extrabold text-base tracking-tight text-foreground">
                Kumar <span className="text-accent">Photo</span> Framing
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium photo framing and printing services in Gandhinagar.
              Trusted by thousands of happy customers.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <span className="text-sm font-medium text-muted-foreground">
                  Canvas Photo Framing
                </span>
              </li>
              <li>
                <span className="text-sm font-medium text-muted-foreground">
                  Cold Lamination
                </span>
              </li>
              <li>
                <span className="text-sm font-medium text-muted-foreground">
                  LED Light Framing
                </span>
              </li>
              <li>
                <span className="text-sm font-medium text-muted-foreground">
                  Acrylic Framing
                </span>
              </li>
              <li>
                <span className="text-sm font-medium text-muted-foreground">
                  Custom Printing
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:8733081415"
                  className="flex items-start gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width={15}
                    height={15}
                    className="mt-0.5 text-accent shrink-0"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  87330 81415
                </a>
              </li>
              <li>
                <a
                  href="tel:9978508955"
                  className="flex items-start gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width={15}
                    height={15}
                    className="mt-0.5 text-accent shrink-0"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  99785 08955
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width={15}
                  height={15}
                  className="mt-0.5 text-accent shrink-0"
                >
                  <path
                    fillRule="evenodd"
                    d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>
                  C-101,102 Radhe Arcade, Near SBI Bank, Kudasan, Gandhinagar
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 Kumar Photo Framing. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-accent transition-colors font-medium">
              Privacy Policy
            </a>
            <a href="#hero" className="hover:text-accent transition-colors font-medium">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
