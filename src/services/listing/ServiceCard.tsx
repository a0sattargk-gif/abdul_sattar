"use client";

import Link from "next/link";
import { PrismicNextImage } from "@prismicio/next";
import { ArrowUpRight, Clock, Layers } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

import { parseServiceTechnologies } from "@/services/parseTechnologies";
import type { ServiceDocument } from "../../../prismicio-types";

interface ServiceCardProps {
  service: ServiceDocument;
  index?: number;
  priority?: boolean;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function ServiceCard({
  service,
  index = 0,
  priority = false,
}: ServiceCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const number = String(index + 1).padStart(2, "0");

  const title = service.data.service_name || "Untitled service";
  const description =
    service.data.short_description || "Service details are being updated.";

  const cardImage = service.data.card_image?.url
    ? service.data.card_image
    : service.data.hero_image;

  const parsedTechs = parseServiceTechnologies(service.data.technologies);
  const visibleTechs = parsedTechs.slice(0, 4);
  const extraTechCount = Math.max(parsedTechs.length - visibleTechs.length, 0);

  const specs = [
    service.data.typical_timeline
      ? { label: "Timeline", value: service.data.typical_timeline, icon: Clock }
      : null,
    service.data.delivery_model
      ? { label: "Delivery", value: service.data.delivery_model, icon: Layers }
      : null,
  ].filter(
    (item): item is { label: string; value: string; icon: typeof Clock } =>
      item !== null,
  );

  return (
    <m.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
        ease: EASE_OUT,
      }}
      className="group h-full"
    >
      <Link
        href={`/services/${service.uid}`}
        aria-label={`View ${title} service`}
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_12px_32px_-14px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-navy-400 hover:shadow-[0_22px_50px_-16px_rgba(15,23,42,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 focus-visible:ring-offset-4"
      >
        {/* Visual Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-navy-200 bg-navy-950">
          {cardImage?.url ? (
            <>
              <PrismicNextImage
                field={cardImage}
                fill
                priority={priority}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                fallbackAlt=""
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/50 via-navy-950/10 to-navy-950/20"
              />
            </>
          ) : (
            <div className="relative flex size-full items-center justify-center bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 cyber-grid opacity-20"
              />
              <span className="font-mono text-4xl font-black tracking-tight text-white/15">
                {number}
              </span>
            </div>
          )}

          {/* Index Chip */}
          <span
            aria-hidden="true"
            className="absolute left-4 top-4 z-10 inline-flex items-center rounded-xl border border-white/15 bg-navy-950/90 px-3 py-1 font-mono text-xs font-bold tracking-[0.14em] text-white shadow-sm backdrop-blur-md"
          >
            {number}
          </span>

          {/* Starting Price Pill */}
          {service.data.starting_price && (
            <span className="absolute right-4 top-4 z-10 inline-flex items-center rounded-xl border border-navy-200/90 bg-white/95 px-3 py-1 text-[11px] font-bold text-navy-950 shadow-sm backdrop-blur-md">
              From {service.data.starting_price}
            </span>
          )}

          {/* Bottom emerald accent line */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[3px] w-0 bg-emerald-brand-600 transition-[width] duration-500 ease-out group-hover:w-full"
          />
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h2 className="text-xl font-extrabold leading-snug tracking-tight text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700 sm:text-2xl">
            {title}
          </h2>

          <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-navy-700">
            {description}
          </p>

          {/* Consistent Specs Strip */}
          {specs.length > 0 && (
            <dl className="mt-4 divide-y divide-navy-200/80 overflow-hidden rounded-xl border border-navy-200/90 bg-navy-50/75">
              {specs.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 px-3 py-2.5"
                >
                  <dt className="flex shrink-0 items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.12em] text-navy-600">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-navy-200/90 bg-white text-navy-900 shadow-2xs">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{label}</span>
                  </dt>
                  <dd className="min-w-0 text-right text-xs font-bold leading-snug text-navy-950">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Parsed Skill / Tech Stack Chips */}
          {visibleTechs.length > 0 && (
            <ul
              className="mt-4 flex flex-wrap gap-1.5"
              aria-label={`${title} technologies`}
            >
              {visibleTechs.map((tech) => (
                <li key={tech} className="max-w-full">
                  <span className="inline-flex max-w-full items-center break-words rounded-lg border border-navy-200/80 bg-navy-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-navy-800 transition-colors duration-200 group-hover:border-emerald-brand-200 group-hover:bg-emerald-brand-50/70 group-hover:text-emerald-brand-900">
                    {tech}
                  </span>
                </li>
              ))}
              {extraTechCount > 0 && (
                <li>
                  <span className="inline-flex items-center rounded-lg border border-navy-200/80 bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-navy-600">
                    +{extraTechCount}
                  </span>
                </li>
              )}
            </ul>
          )}

          {/* Footer Action */}
          <div className="mt-auto pt-5">
            <div className="flex items-center justify-between gap-3 border-t border-navy-200/80 pt-4">
              <span className="text-sm font-bold text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700">
                Explore Service
              </span>

              <span className="flex size-8 items-center justify-center rounded-full border border-navy-200 bg-navy-50 text-navy-900 transition-all duration-200 group-hover:border-emerald-brand-600 group-hover:bg-emerald-brand-600 group-hover:text-white">
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </m.article>
  );
}
