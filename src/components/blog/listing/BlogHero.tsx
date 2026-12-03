export default function BlogHero() {
  return (
    <section
      aria-labelledby="blog-page-heading"
      className="relative overflow-hidden border-b border-navy-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cyber-grid opacity-60"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center rounded-full border border-navy-200 bg-navy-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
          Engineering Insights
        </div>

        <h1
          id="blog-page-heading"
          className="mt-6 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl"
        >
          Practical ideas for{" "}
          <span className="text-emerald-brand-600">
            building better software
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-navy-700 sm:text-lg">
          Articles from our engineering studio on scalable architecture, Shopify &amp; WordPress, cloud systems,
          frontend performance, and production craft.
        </p>
      </div>
    </section>
  );
}
