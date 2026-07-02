import { siteConfig } from "../data/siteConfig";

const labelColors: Record<string, string> = {
  Signature: "bg-brand-red text-white",
  Popular: "bg-brand-amber text-white",
  "Unexpected Hit": "bg-brand-navy text-white",
  "Fan Favourite": "bg-brand-dark text-white",
};

const gradientClasses = [
  "bg-gradient-to-br from-brand-red to-brand-amber",
  "bg-gradient-to-br from-brand-navy to-brand-navy-light",
  "bg-gradient-to-br from-brand-amber to-brand-amber-light",
  "bg-gradient-to-br from-brand-dark to-brand-slate",
];

const icons = [
  <svg key="star" className="h-10 w-10 text-white/40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2l2.09 6.26L21 9.27l-5.18 4.73L17.82 22 12 17.77 6.18 22l1.09-7.95L2 9.27l6.91-1.01z" />
  </svg>,
  <svg key="burger" className="h-10 w-10 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 15h16a2 2 0 0 1 0 4H4a2 2 0 0 1 0-4z" />
    <path d="M4 9h16a2 2 0 0 1 0 4H4a2 2 0 0 1 0-4z" />
    <path d="M6 9V5a6 6 0 0 1 12 0v4" />
  </svg>,
  <svg key="soup" className="h-10 w-10 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 11h18v2a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8v-2z" />
    <path d="M12 4v3" />
    <path d="M8 4v1" />
    <path d="M16 4v1" />
  </svg>,
  <svg key="sausage" className="h-10 w-10 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 20a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6z" />
    <path d="M9 8h6" />
    <path d="M9 12h6" />
    <path d="M9 16h4" />
  </svg>,
];

export default function FeaturedItems() {
  return (
    <section id="featured" className="bg-brand-offwhite py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            What to Order
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-brand-amber" />
            <svg className="h-5 w-5 text-brand-amber" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.09 6.26L21 9.27l-5.18 4.73L17.82 22 12 17.77 6.18 22l1.09-7.95L2 9.27l6.91-1.01z" />
            </svg>
            <span className="h-px w-12 bg-brand-amber" />
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.featuredItems.map((item, i) => (
            <div
              key={item.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className={`relative flex h-44 items-center justify-center ${gradientClasses[i]}`}>
                {icons[i]}
                <span
                  className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold ${
                    labelColors[item.label] ?? "bg-brand-navy text-white"
                  }`}
                >
                  {item.label}
                </span>
                {"price" in item && (
                  <span className="absolute top-3 right-3 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {item.price}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold text-brand-dark">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
