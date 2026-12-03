import Link from "next/link";
import { PrismicNextLink } from "@prismicio/next";
import { PrismicRichText, type JSXMapSerializer } from "@prismicio/react";

import type { ServiceDocument } from "../../../prismicio-types";

interface ServicePricingProps {
  plans: ServiceDocument["data"]["pricing_plans"];
}

function createFeatureComponents(isFeatured: boolean): JSXMapSerializer {
  const itemTextColor = isFeatured ? "text-navy-200" : "text-navy-700";
  const iconColor = isFeatured
    ? "text-emerald-brand-500"
    : "text-emerald-brand-600";
  const strongColor = isFeatured ? "text-white" : "text-navy-950";
  const linkColor = isFeatured
    ? "text-emerald-brand-400 hover:text-emerald-brand-300"
    : "text-emerald-brand-700 hover:text-emerald-brand-800";

  const CheckRow = ({ children }: { children: React.ReactNode }) => (
    <div className={`flex items-start gap-3 text-sm leading-relaxed ${itemTextColor}`}>
      <svg
        className={`mt-1 size-4 shrink-0 ${iconColor}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2.5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 12.75l6 6 9-13.5"
        />
      </svg>
      <div className="min-w-0 [&_p]:inline">{children}</div>
    </div>
  );

  return {
    list: ({ children }) => <ul className="space-y-3">{children}</ul>,
    oList: ({ children }) => <ol className="space-y-3">{children}</ol>,
    listItem: ({ children }) => (
      <li>
        <CheckRow>{children}</CheckRow>
      </li>
    ),
    oListItem: ({ children }) => (
      <li>
        <CheckRow>{children}</CheckRow>
      </li>
    ),
    paragraph: ({ children }) => (
      <div className="not-first:mt-2.5">
        <CheckRow>{children}</CheckRow>
      </div>
    ),
    strong: ({ children }) => (
      <strong className={`font-bold ${strongColor}`}>{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    hyperlink: ({ node, children }) => (
      <a
        href={node.data.url}
        target={
          "target" in node.data && node.data.target ? node.data.target : undefined
        }
        rel={
          "target" in node.data && node.data.target === "_blank"
            ? "noopener noreferrer"
            : undefined
        }
        className={`font-semibold underline underline-offset-4 ${linkColor}`}
      >
        {children}
      </a>
    ),
  };
}

function createDescComponents(isFeatured: boolean): JSXMapSerializer {
  const textColor = isFeatured ? "text-navy-300" : "text-navy-600";
  const strongColor = isFeatured ? "text-white" : "text-navy-900";

  return {
    paragraph: ({ children }) => (
      <p className={`mt-2 text-sm leading-relaxed ${textColor}`}>{children}</p>
    ),
    list: ({ children }) => (
      <ul className={`mt-2 list-disc space-y-1 pl-5 text-sm ${textColor}`}>
        {children}
      </ul>
    ),
    listItem: ({ children }) => <li>{children}</li>,
    strong: ({ children }) => (
      <strong className={`font-semibold ${strongColor}`}>{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
  };
}

const lightFeatureComponents = createFeatureComponents(false);
const featuredFeatureComponents = createFeatureComponents(true);
const lightDescComponents = createDescComponents(false);
const featuredDescComponents = createDescComponents(true);

export default function ServicePricing({ plans }: ServicePricingProps) {
  const visiblePlans = plans.filter(
    (plan) => plan.plan_name || plan.plan_description || plan.price,
  );

  if (visiblePlans.length === 0) {
    return null;
  }

  const gridColsClass =
    visiblePlans.length === 1
      ? "mx-auto max-w-lg"
      : visiblePlans.length === 2
        ? "mx-auto max-w-4xl lg:grid-cols-2"
        : "lg:grid-cols-3";

  return (
    <section
      id="pricing"
      aria-labelledby="service-pricing-heading"
      className="border-b border-navy-200 bg-navy-50/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-navy-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
            Transparent Pricing
          </div>

          <h2
            id="service-pricing-heading"
            className="mt-4 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl lg:text-4xl"
          >
            Predictable Investment, Real Impact
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-navy-700 sm:text-base">
            Choose the engagement model that matches your product roadmap.
            Every tier includes senior architecture review and dedicated sprint execution.
          </p>
        </div>

        <div className={`mt-14 grid gap-8 ${gridColsClass}`}>
          {visiblePlans.map((plan, index) => {
            const isFeatured = Boolean(plan.featured);
            const hasCustomPrice = !plan.price || plan.price.trim() === "";

            return (
              <article
                key={`${plan.plan_name}-${index}`}
                className={[
                  "relative flex flex-col justify-between rounded-3xl p-7 transition duration-300 sm:p-8",
                  isFeatured
                    ? "z-10 border-2 border-emerald-brand-600 bg-navy-950 text-white shadow-[0_24px_60px_-14px_rgba(15,23,42,0.35)]"
                    : "border border-navy-200 bg-white text-navy-950 shadow-sm hover:border-navy-300",
                ].join(" ")}
              >
                {isFeatured && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-emerald-brand-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                    Recommended
                  </span>
                )}

                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      {plan.plan_name && (
                        <h3 className={`text-xl font-extrabold tracking-tight sm:text-2xl ${isFeatured ? "text-white" : "text-navy-950"}`}>
                          {plan.plan_name}
                        </h3>
                      )}

                      {plan.timeline && (
                        <p
                          className={[
                            "mt-1 text-xs font-semibold uppercase tracking-wider",
                            isFeatured
                              ? "text-navy-300"
                              : "text-navy-600",
                          ].join(" ")}
                        >
                          Typical delivery: {plan.timeline}
                        </p>
                      )}
                    </div>
                  </div>

                  {plan.plan_description && (
                    <PrismicRichText
                      field={plan.plan_description}
                      components={isFeatured ? featuredDescComponents : lightDescComponents}
                    />
                  )}

                  <div className={`mt-6 border-t border-b py-6 ${isFeatured ? "border-navy-800" : "border-navy-200"}`}>
                    {hasCustomPrice ? (
                      <div>
                        <p
                          className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${isFeatured ? "text-white" : "text-navy-950"}`}
                        >
                          Custom Scope
                        </p>
                        <p className={`mt-1 text-xs font-medium ${isFeatured ? "text-navy-300" : "text-navy-600"}`}>
                          Tailored quote based on your exact requirements
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${isFeatured ? "text-white" : "text-navy-950"}`}>
                          {plan.price}
                        </p>
                        <p className={`mt-1 text-xs font-medium ${isFeatured ? "text-navy-300" : "text-navy-600"}`}>
                          Fixed-price milestone engagement
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6">
                    <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${isFeatured ? "text-navy-300" : "text-emerald-brand-700"}`}>
                      Included in this tier:
                    </p>

                    <PrismicRichText
                      field={plan.features}
                      components={isFeatured ? featuredFeatureComponents : lightFeatureComponents}
                    />
                  </div>
                </div>

                <div className={`mt-8 border-t pt-6 ${isFeatured ? "border-white/15" : "border-navy-200"}`}>
                  {plan.button && plan.button.link_type !== "Any" ? (
                    <PrismicNextLink
                      field={plan.button}
                      className={[
                        "inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3.5 text-sm font-extrabold transition duration-200",
                        isFeatured
                          ? "bg-emerald-brand-500 text-navy-950 hover:bg-emerald-brand-400"
                          : "border border-navy-200 bg-navy-950 text-white hover:bg-navy-800",
                      ].join(" ")}
                    >
                      Choose This Plan →
                    </PrismicNextLink>
                  ) : (
                    <Link
                      href="/contact"
                      className={[
                        "inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3.5 text-sm font-extrabold transition duration-200",
                        isFeatured
                          ? "bg-emerald-brand-500 text-navy-950 hover:bg-emerald-brand-400"
                          : "border border-navy-200 bg-navy-950 text-white hover:bg-navy-800",
                      ].join(" ")}
                    >
                      Choose This Plan →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Pricing assurance footnotes */}
        <div className="mt-12 text-center text-xs text-navy-600 max-w-2xl mx-auto font-medium">
          <p>
            ✓ 100% code ownership &amp; clean Git history &nbsp;•&nbsp; ✓ Dedicated
            engineering pod communication &nbsp;•&nbsp; ✓ Comprehensive
            technical handover
          </p>
        </div>
      </div>
    </section>
  );
}
