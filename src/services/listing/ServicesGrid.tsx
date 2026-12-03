"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

import PaginationControls from "@/components/shared/PaginationControls";
import { usePagination } from "@/hooks/usePagination";

import type { ServiceDocument } from "../../../prismicio-types";
import ServiceCard from "./ServiceCard";

interface ServicesGridProps {
  services: ServiceDocument[];
  pageSize?: number;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function ServicesGrid({
  services,
  pageSize = 6,
}: ServicesGridProps) {
  const shouldReduceMotion = useReducedMotion();
  const pagination = usePagination({
    items: services,
    pageSize,
    scrollToTopOnChange: true,
    scrollTargetSelector: "#services-grid-heading",
  });

  const startIndex = (pagination.currentPage - 1) * pagination.pageSize;

  return (
    <LazyMotion features={domAnimation}>
      <section
        aria-labelledby="services-grid-heading"
        className="relative border-b border-navy-200 bg-navy-50/75 py-12 sm:py-16 lg:py-20"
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
                  Core Services
                </p>
              </div>

              <h2
                id="services-grid-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl lg:text-4xl"
              >
                Choose the support your product needs
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-navy-700 sm:text-base">
              Turnkey builds or embedded sprint pods tailored to your roadmap.
            </p>
          </m.div>

          {services.length > 0 ? (
            <>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-7">
                {pagination.paginatedItems.map((service, index) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    index={startIndex + index}
                    priority={index < 2}
                  />
                ))}
              </div>

              <PaginationControls
                {...pagination}
                itemLabel="services"
              />
            </>
          ) : (
            <div className="mt-8 rounded-2xl border border-navy-200 bg-white p-8 text-center shadow-sm">
              <p className="text-navy-700">
                Services are currently being updated.
              </p>
            </div>
          )}
        </div>
      </section>
    </LazyMotion>
  );
}
