import { siteConfig } from "../data/siteConfig";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark py-16 text-brand-offwhite/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="gap-12 lg:grid lg:grid-cols-3">
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand-offwhite">
              {siteConfig.businessName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              Creative poutines, smash burgers, and fresh-cut fries in Sandy
              Hill, Ottawa.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <p>
                {siteConfig.address.street}, {siteConfig.address.city},{" "}
                {siteConfig.address.province} {siteConfig.address.postalCode}
              </p>
              <p className="text-brand-offwhite/60">
                {siteConfig.address.corner}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-brand-offwhite uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-brand-offwhite"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-brand-offwhite uppercase">
              Hours
            </h3>
            <div className="mt-4 space-y-1.5 text-sm">
              <p>Open Daily: 11:00 a.m. &ndash; 7:00 p.m.</p>
              <p className="text-brand-offwhite/50 text-xs">
                Hours may vary — we&rsquo;re a mobile food truck!
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-offwhite/10 transition-colors hover:bg-brand-offwhite/20"
                aria-label="Facebook"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-offwhite/10 transition-colors hover:bg-brand-offwhite/20"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-offwhite/10 pt-8">
          <div className="flex flex-col items-center gap-3 text-center text-xs sm:flex-row sm:justify-between sm:text-left">
            <p className="text-brand-offwhite/50">
              {siteConfig.address.corner} &middot; {siteConfig.address.neighbourhood}, {siteConfig.address.city}
            </p>
            <p className="text-brand-offwhite/50">
              &copy; 2026 {siteConfig.businessName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
