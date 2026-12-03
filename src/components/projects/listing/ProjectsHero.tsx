export default function ProjectsHero() {
  return (
    <section
      aria-labelledby="projects-page-heading"
      className="relative overflow-hidden border-b border-navy-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cyber-grid opacity-60"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center rounded-full border border-navy-200 bg-navy-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
          Agency Case Studies
        </div>

        <h1
          id="projects-page-heading"
          className="mt-6 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl"
        >
          Products built around{" "}
          <span className="text-emerald-brand-600">
            real technical challenges
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-navy-700 sm:text-lg">
          Explore full-stack engineering, scalable SaaS architectures, Shopify &amp; WordPress platforms, and high-impact digital experiences.
        </p>
      </div>
    </section>
  );
}
