const capabilities = [
  "API Integration",
  "Database Design",
  "Authentication",
  "Cloud Deployment",
  "Performance Optimization",
  "Existing Project Support",
];

export default function RelatedCapabilities() {
  return (
    <section
      aria-labelledby="related-capabilities-heading"
      className="border-b border-navy-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-brand-700">
            Related Capabilities
          </p>

          <h2
            id="related-capabilities-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-navy-950"
          >
            Supporting expertise across the product stack
          </h2>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {capabilities.map((capability) => (
            <li
              key={capability}
              className="rounded-full border border-navy-200 bg-navy-50 px-4 py-2 text-sm font-semibold text-navy-900 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-950 hover:bg-navy-950 hover:text-white"
            >
              {capability}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
