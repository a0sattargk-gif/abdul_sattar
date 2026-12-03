import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import { STUDIO_ENGAGEMENT_MODELS } from "@/constants/about/strengths";

export default function StudioEngagement() {
  return (
    <section
      aria-labelledby="about-engagement-heading"
      className="border-b border-navy-200 bg-navy-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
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
            Built to match how your team ships software
          </h2>

          <p className="mt-4 text-base leading-relaxed text-navy-700 sm:text-lg">
            Whether you need an end-to-end MVP launch, a dedicated weekly sprint
            pod, or ongoing architectural stewardship, Sattar Web Studio adapts
            cleanly to your roadmap.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-8">
          {STUDIO_ENGAGEMENT_MODELS.map((model) => {
            const isFeatured = Boolean(model.featured);

            return (
              <Card3D
                key={model.id}
                maxTilt={4}
                scale={1.01}
                className="h-full"
              >
                <article
                  className={[
                    "flex h-full flex-col justify-between rounded-3xl p-6 transition duration-200 sm:p-8",
                    isFeatured
                      ? "border-2 border-emerald-brand-600 bg-navy-950 text-white shadow-[0_24px_55px_-14px_rgba(15,23,42,0.3)]"
                      : "border border-navy-200 bg-white text-navy-950 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)]",
                  ].join(" ")}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={[
                          "inline-flex items-center rounded-lg px-3 py-1 text-[11px] font-bold uppercase tracking-wider",
                          isFeatured
                            ? "bg-emerald-brand-600 text-white"
                            : "bg-navy-100 text-navy-900",
                        ].join(" ")}
                      >
                        {model.badge}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 text-xl font-extrabold tracking-tight ${
                        isFeatured ? "text-white" : "text-navy-950"
                      }`}
                    >
                      {model.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isFeatured ? "text-navy-200" : "text-navy-700"
                      }`}
                    >
                      {model.description}
                    </p>

                    <div
                      className={[
                        "mt-5 rounded-xl border border-l-4 p-3.5",
                        isFeatured
                          ? "border-navy-800 border-l-emerald-brand-600 bg-navy-900"
                          : "border-navy-200 border-l-navy-950 bg-navy-50",
                      ].join(" ")}
                    >
                      <p
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          isFeatured ? "text-navy-300" : "text-navy-600"
                        }`}
                      >
                        Best Suited For
                      </p>
                      <p
                        className={`mt-1 text-xs font-semibold ${
                          isFeatured ? "text-white" : "text-navy-950"
                        }`}
                      >
                        {model.bestFor}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {model.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className={`flex items-start gap-2.5 text-xs font-semibold leading-relaxed sm:text-sm ${
                            isFeatured ? "text-navy-200" : "text-navy-800"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`font-bold ${
                              isFeatured
                                ? "text-emerald-brand-500"
                                : "text-emerald-brand-700"
                            }`}
                          >
                            ✓
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-8 border-t pt-5 ${
                      isFeatured ? "border-navy-800" : "border-navy-200"
                    }`}
                  >
                    <Link
                      href="/contact"
                      className={[
                        "group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition duration-200",
                        isFeatured
                          ? "bg-emerald-brand-600 text-white hover:bg-emerald-brand-700"
                          : "bg-navy-950 text-white hover:bg-emerald-brand-600",
                      ].join(" ")}
                    >
                      <span>Select {model.badge}</span>
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Card3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
