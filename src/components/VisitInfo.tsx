import type { ReactNode } from "react";
import { siteConfig } from "../data/siteConfig";

const cards: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Food Truck Location",
    text: "You'll find us parked at the corner of Friel and Wilbrod in Sandy Hill — look for the truck!",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22c4-4 8-7.5 8-12a8 8 0 1 0-16 0c0 4.5 4 8 8 12z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "Outdoor Eating",
    text: "We're a street-side food truck — enjoy your meal outdoors in the Sandy Hill neighbourhood.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
    ),
  },
  {
    title: "Cash & Cards Accepted",
    text: "We accept both cash and card payments — whatever's easiest for you.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    title: "Mobile Truck",
    text: "We're a mobile food truck and may move for special events or festivals. Check our social media for updates.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
];

export default function VisitInfo() {
  return (
    <section id="visit" className="bg-brand-offwhite py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            Planning Your Visit
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-brand-amber" />
            <svg className="h-5 w-5 text-brand-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22c4-4 8-7.5 8-12a8 8 0 1 0-16 0c0 4.5 4 8 8 12z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="h-px w-12 bg-brand-amber" />
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-brand-offwhite-dark bg-white p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy">
                {card.icon}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-brand-dark">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                {card.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-brand-navy px-6 py-8 text-center sm:px-12">
          <p className="text-lg leading-relaxed font-medium text-brand-offwhite">
            No reservations needed — just walk up to the truck and order.
            We&rsquo;re at the corner of Friel &amp; Wilbrod in Sandy Hill.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-brand-slate">
          {siteConfig.paymentNotice}
        </p>
      </div>
    </section>
  );
}
