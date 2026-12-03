export default function ServicesHero() {
  return (
    <section
      aria-labelledby="services-page-heading"
      className="relative overflow-hidden border-b border-navy-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cyber-grid opacity-60"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center rounded-full border border-navy-200 bg-navy-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
          Agency Engineering Capabilities
        </div>

        <h1
          id="services-page-heading"
          className="mt-6 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl"
        >
          Full-cycle engineering for{" "}
          <span className="text-emerald-brand-600">
            modern digital products
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-navy-700 sm:text-lg">
          Frontend, backend, Shopify, WordPress, mobile, and cloud architecture
          services focused on performance, scalability, and reliable delivery.
        </p>
      </div>
    </section>
  );
}
