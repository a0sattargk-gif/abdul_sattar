"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

const capabilities = [
  "API Integration",
  "Database Design",
  "Authentication",
  "Cloud Deployment",
  "Performance Optimization",
  "Existing Project Support",
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function RelatedCapabilities() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <section
        aria-labelledby="related-capabilities-heading"
        className="border-b border-navy-200 bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-emerald-brand-600"
                />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                  Related Capabilities
                </p>
              </div>

              <h2
                id="related-capabilities-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl"
              >
                Supporting expertise across the stack
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-navy-700 sm:text-base">
              Foundational engineering practices baked into every engagement.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability, idx) => (
              <m.li
                key={capability}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: EASE_OUT,
                }}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-navy-200 bg-navy-50/75 px-4 py-3.5 transition-all duration-200 hover:border-navy-950 hover:bg-navy-950 hover:text-white"
              >
                <span className="text-sm font-bold tracking-tight text-navy-950 transition-colors group-hover:text-white">
                  {capability}
                </span>
                <span className="font-mono text-xs font-bold text-emerald-brand-700 transition-colors group-hover:text-emerald-brand-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </m.li>
            ))}
          </ul>
        </div>
      </section>
    </LazyMotion>
  );
}
