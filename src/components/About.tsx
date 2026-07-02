const stats = [
  { value: "5.0", label: "Uber Eats Stars" },
  { value: "140+", label: "Ratings" },
  { value: "8", label: "Poutine Varieties" },
];

export default function About() {
  return (
    <section id="about" className="bg-brand-offwhite py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="items-center gap-16 lg:grid lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-navy via-brand-navy-light to-brand-dark p-10 sm:p-14">
            <div className="absolute top-6 right-6 opacity-10">
              <svg className="h-32 w-32 text-brand-amber" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.09 6.26L21 9.27l-5.18 4.73L17.82 22 12 17.77 6.18 22l1.09-7.95L2 9.27l6.91-1.01z" />
              </svg>
            </div>
            <div className="relative z-10">
              <h3 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                Ahead by a Poutine
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-white/75">
                From classic fries and gravy to the legendary General Tao Chicken
                Poutine — we bring creative Canadian comfort food to the streets
                of Sandy Hill.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="font-heading text-2xl font-bold text-brand-amber sm:text-3xl">
                      {s.value}
                    </p>
                    <p className="mt-1 text-sm text-white/60">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 lg:mt-0">
            <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
              A Sandy Hill Original
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-brand-slate">
              <p>
                Tragically Chip Wagon is a food truck parked at the corner of
                Friel and Wilbrod in Sandy Hill, Ottawa. Named after Canada's
                beloved rock band The Tragically Hip, we bring the same spirit to
                our food — bold, creative, and unapologetically Canadian.
              </p>
              <p>
                What started as a classic chip wagon has grown into a
                neighbourhood favourite, known for creative poutines that go way
                beyond the basics. Our signature General Tao Chicken Poutine has
                become the stuff of local legend, but we've also turned heads
                with unexpected hits like our homemade chicken noodle soup.
              </p>
              <p>
                Whether you're grabbing a smash burger on your lunch break,
                loading up on a Sausage Party Poutine after a late night, or
                stopping by for Nathan's hot dogs on a sunny afternoon — we're
                here to feed you right. Fresh-cut fries, real cheese curds,
                friendly faces, and a whole lot of rock and roll.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
