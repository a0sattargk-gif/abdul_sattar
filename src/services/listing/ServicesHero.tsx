export default function ServicesHero() {
  const pillars = [
    { label: "Architecture", value: "System-First" },
    { label: "Cadence", value: "Weekly Sprints" },
    { label: "Ownership", value: "100% Client IP" },
  ];

  return (
    <section
      aria-labelledby="services-page-heading"
      className="relative overflow-hidden border-b border-navy-200 bg-white py-14 sm:py-16 lg:py-20"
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
          className="mt-5 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl"
        >
          Full-cycle engineering for{" "}
          <span className="text-emerald-brand-600">
            modern digital products
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-navy-700 sm:text-lg">
          Web platforms, backend APIs, Shopify, WordPress, mobile, and cloud
          architecture engineered for speed, reliability, and scale.
        </p>

        <dl className="mx-auto mt-9 grid max-w-2xl grid-cols-3 divide-x divide-navy-200 rounded-2xl border border-navy-200 bg-navy-50/80 py-3.5 text-center shadow-2xs">
          {pillars.map((pillar) => (
            <div key={pillar.label} className="px-3 sm:px-5">
              <dd className="font-mono text-sm font-extrabold tracking-tight text-navy-950 sm:text-base">
                {pillar.value}
              </dd>
              <dt className="mt-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-emerald-brand-700">
                {pillar.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
