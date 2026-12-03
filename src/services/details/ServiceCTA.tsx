import Link from "next/link";
import { PrismicNextLink } from "@prismicio/next";
import { PrismicRichText, type JSXMapSerializer } from "@prismicio/react";

import type { ServiceDocument } from "../../../prismicio-types";

const ctaDescComponents: JSXMapSerializer = {
  paragraph: ({ children }) => (
    <p className="text-sm leading-relaxed text-navy-200 sm:text-base not-first:mt-2">
      {children}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="font-bold text-white">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  list: ({ children }) => (
    <ul className="mx-auto mt-3 max-w-lg list-disc space-y-1.5 pl-5 text-left text-sm text-navy-200">
      {children}
    </ul>
  ),
  listItem: ({ children }) => <li className="[&_p]:inline">{children}</li>,
};

interface ServiceCTAProps {
  service: ServiceDocument;
}

export default function ServiceCTA({ service }: ServiceCTAProps) {
  const ctaData = service.data.cta?.[0];
  const serviceTitle = service.data.service_name || "this service";

  const heading =
    ctaData?.cta_heading ||
    `Ready to Elevate Your Product with ${serviceTitle}?`;

  const hasCustomDesc =
    Boolean(ctaData?.cta_description && ctaData.cta_description.length > 0);

  return (
    <section className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-navy-800 bg-navy-950 px-6 py-14 text-center shadow-[0_30px_70px_-15px_rgba(15,23,42,0.35)] sm:px-12 sm:py-16">
          <div className="relative mx-auto max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-navy-700 bg-navy-900 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Let&apos;s Build Together
            </div>

            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {heading}
            </h2>

            {hasCustomDesc ? (
              <div className="mt-4">
                <PrismicRichText
                  field={ctaData?.cta_description}
                  components={ctaDescComponents}
                />
              </div>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-navy-200 sm:text-base">
                Let&apos;s discuss your technical architecture, timeline, and
                goals. You&apos;ll receive an actionable scoping roadmap, clear
                milestones, and a fixed investment proposal.
              </p>
            )}

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {ctaData?.cta_button && ctaData.cta_button.link_type !== "Any" ? (
                <PrismicNextLink
                  field={ctaData.cta_button}
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700"
                >
                  Schedule a Consultation →
                </PrismicNextLink>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700"
                >
                  Schedule a Consultation →
                </Link>
              )}

              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-navy-700 bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-navy-800"
              >
                Browse All Services
              </Link>
            </div>

            {/* Value Badges */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-navy-800 pt-8 text-xs font-medium text-navy-200">
              <span className="flex items-center gap-1.5">
                <svg
                  className="size-4 text-emerald-brand-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Fast 24-hour response
              </span>

              <span className="flex items-center gap-1.5">
                <svg
                  className="size-4 text-emerald-brand-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                No obligation technical scope
              </span>

              <span className="flex items-center gap-1.5">
                <svg
                  className="size-4 text-emerald-brand-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                  />
                </svg>
                100% IP &amp; code ownership
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
