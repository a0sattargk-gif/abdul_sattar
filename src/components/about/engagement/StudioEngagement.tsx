"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

import { STUDIO_ENGAGEMENT_MODELS } from "@/constants/about/strengths";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function StudioEngagement() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <section
        aria-labelledby="about-engagement-heading"
        className="border-b border-navy-200 bg-navy-50/75 py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-emerald-brand-600"
                />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                  Engagement Models
                </p>
              </div>

              <h2
                id="about-engagement-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl lg:text-4xl"
              >
                Three ways to engage our team
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-navy-700 sm:text-base">
              Pick fixed-scope delivery, an embedded weekly pod, or ongoing care.
            </p>
          </m.div>

          {/* Horizontal Architectural Engagement Rows */}
          <div className="mt-8 space-y-3.5">
            {STUDIO_ENGAGEMENT_MODELS.map((model, idx) => {
              const isFeatured = Boolean(model.featured);
              const code = String(idx + 1).padStart(2, "0");

              return (
                <m.article
                  key={model.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.08,
                    ease: EASE_OUT,
                  }}
                  className={[
                    "group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-6",
                    isFeatured
                      ? "border-emerald-brand-500/60 bg-navy-950 text-white shadow-[0_22px_50px_-16px_rgba(15,23,42,0.34)] ring-1 ring-emerald-brand-500/20"
                      : "border-navy-200 bg-white text-navy-950 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] hover:border-navy-400 hover:shadow-[0_18px_40px_-16px_rgba(15,23,42,0.14)]",
                  ].join(" ")}
                >
                  {isFeatured && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(16,185,129,0.16),transparent_55%)]"
                    />
                  )}

                  <div className="relative grid items-center gap-5 lg:grid-cols-12 lg:gap-6">
                    {/* Left: Code, Badge, Title & Best For */}
                    <div className="lg:col-span-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`font-mono text-xs font-bold tracking-[0.14em] ${
                            isFeatured
                              ? "text-emerald-brand-400"
                              : "text-navy-400"
                          }`}
                        >
                          {code}
                        </span>

                        <span
                          className={[
                            "inline-flex items-center rounded-md px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider",
                            isFeatured
                              ? "bg-emerald-brand-600 text-white"
                              : "bg-navy-100 text-navy-900",
                          ].join(" ")}
                        >
                          {model.badge}
                        </span>

                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            isFeatured
                              ? "text-navy-300"
                              : "text-emerald-brand-700"
                          }`}
                        >
                          {model.bestFor}
                        </span>
                      </div>

                      <h3
                        className={`mt-2.5 text-xl font-extrabold tracking-tight ${
                          isFeatured ? "text-white" : "text-navy-950"
                        }`}
                      >
                        {model.title}
                      </h3>
                    </div>

                    {/* Middle: Concise Value Line + Inline Deliverables */}
                    <div className="lg:col-span-5">
                      <p
                        className={`text-sm leading-relaxed ${
                          isFeatured ? "text-navy-200" : "text-navy-700"
                        }`}
                      >
                        {model.description}
                      </p>

                      <ul className="mt-3 flex flex-wrap gap-2">
                        {model.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className={[
                              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold",
                              isFeatured
                                ? "border-navy-800 bg-navy-900/90 text-navy-100"
                                : "border-navy-200/80 bg-navy-50/80 text-navy-800",
                            ].join(" ")}
                          >
                            <Check
                              aria-hidden="true"
                              className={`size-3 shrink-0 ${
                                isFeatured
                                  ? "text-emerald-brand-400"
                                  : "text-emerald-brand-700"
                              }`}
                              strokeWidth={2.5}
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right: Compact Action */}
                    <div className="flex lg:col-span-3 lg:justify-end">
                      <Link
                        href="/contact"
                        className={[
                          "group/btn inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 lg:w-auto",
                          isFeatured
                            ? "bg-emerald-brand-600 text-white hover:bg-emerald-brand-500"
                            : "bg-navy-950 text-white hover:bg-emerald-brand-600",
                        ].join(" ")}
                      >
                        <span>Get Started</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
