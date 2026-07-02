import { siteConfig } from "../data/siteConfig";

export default function HoursLocation() {
  return (
    <section id="hours" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="gap-16 lg:grid lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
              Hours &amp; Location
            </h2>

            <div className="mt-8 overflow-hidden rounded-xl border border-brand-offwhite-dark">
              {siteConfig.hours.map((entry) => (
                <div
                  key={entry.day}
                  className={`flex items-center justify-between px-5 py-3 text-sm ${
                    entry.closed
                      ? "bg-brand-red/10 font-semibold text-brand-red"
                      : "border-b border-brand-offwhite-dark text-brand-dark last:border-b-0"
                  }`}
                >
                  <span className="font-medium">{entry.day}</span>
                  <span>{entry.closed ? "Closed" : entry.time}</span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-brand-slate">
              {siteConfig.hoursDisclaimer}
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3 text-sm text-brand-dark">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-navy" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22c4-4 8-7.5 8-12a8 8 0 1 0-16 0c0 4.5 4 8 8 12z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  {siteConfig.address.street}, {siteConfig.address.city},{" "}
                  {siteConfig.address.province} {siteConfig.address.postalCode}
                  <br />
                  <span className="text-brand-slate">
                    {siteConfig.address.corner} &middot; {siteConfig.address.neighbourhood}
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-lg bg-brand-offwhite px-4 py-3 text-sm text-brand-slate">
              <svg className="h-4 w-4 shrink-0 text-brand-navy" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              We&rsquo;re a mobile food truck — hours and location may change.
              Check our social media for the latest updates.
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={siteConfig.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-amber-light"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22c4-4 8-7.5 8-12a8 8 0 1 0-16 0c0 4.5 4 8 8 12z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Get Directions
              </a>
              <a
                href={siteConfig.links.uberEats}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-navy px-6 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                Order on Uber Eats
              </a>
            </div>
          </div>

          <div className="mt-12 lg:mt-0">
            <div className="overflow-hidden rounded-2xl border border-brand-offwhite-dark">
              <iframe
                title="Tragically Chip Wagon location on Google Maps"
                src={siteConfig.links.googleMapsEmbed}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
