import Link from "next/link";
import { ArrowRight } from "lucide-react";

import CapabilityList from "./CapabilityList";
import { getFeaturedServices } from "@/services/getFeaturedServices";

export default async function CapabilitiesSection() {
  const services = await getFeaturedServices();

  if (services.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative overflow-hidden border-b border-navy-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Top Editorial Header */}
        <header className="flex flex-col gap-5 border-b border-navy-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-emerald-brand-600"
              />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                Capabilities
              </p>
            </div>

            <h2
              id="capabilities-heading"
              className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-navy-950 sm:text-4xl"
            >
              Engineering support from interface to infrastructure.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-navy-700">
              We turn complex product requirements into reliable digital
              experiences across frontend, backend, Shopify, WordPress, mobile,
              and scalable cloud architecture.
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2.5 self-start rounded-xl border border-navy-200 bg-navy-50 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-xs transition-all duration-200 hover:border-navy-950 hover:bg-navy-950 hover:text-white md:self-end"
          >
            <span>Explore all services</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </header>

        {/* Responsive Capabilities Grid (Desktop) & Carousel (Mobile) */}
        <div className="mt-7">
          <CapabilityList services={services} />
        </div>
      </div>
    </section>
  );
}
