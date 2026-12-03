"use client";

import Link from "next/link";
import { PrismicNextImage } from "@prismicio/next";
import { ArrowUpRight, Clock, Layers } from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import { Badge } from "@/components/ui/badge";
import type { FeaturedService } from "@/types/home/featured-service";

interface CapabilityItemProps {
  service: FeaturedService;
  index: number;
}

export default function CapabilityItem({ service, index }: CapabilityItemProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group h-full">
      <Link
        href={`/services/${service.uid}`}
        aria-label={`Learn more about ${service.name}`}
        className="block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 focus-visible:ring-offset-4"
      >
        <Card3D
          maxTilt={6}
          scale={1.015}
          depth={14}
          glareOpacity={0.14}
          className="h-full"
        >
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_14px_38px_-12px_rgba(15,23,42,0.09)] transition-all duration-300 group-hover:border-emerald-brand-600/50 group-hover:shadow-[0_24px_55px_-14px_rgba(15,23,42,0.16)]">
            {/* Visual Thumbnail / Graphic Header */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-navy-200 bg-navy-950">
              {service.image?.url ? (
                <>
                  <PrismicNextImage
                    field={service.image}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackAlt=""
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-navy-950/20"
                  />
                </>
              ) : (
                <div className="relative flex size-full items-center justify-center bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20 cyber-grid"
                  />
                  <span className="font-mono text-4xl font-black tracking-tight text-white/15">
                    {number}
                  </span>
                </div>
              )}

              {/* Index Chip */}
              <span
                aria-hidden="true"
                className="absolute left-4 top-4 z-10 inline-flex items-center rounded-xl border border-navy-800 bg-navy-950 px-3 py-1 font-mono text-xs font-bold tracking-[0.14em] text-white shadow-sm"
              >
                {number}
              </span>

              {/* Starting Price Pill if configured */}
              {service.startingPrice && (
                <span className="absolute bottom-3.5 left-4 z-10 inline-flex items-center rounded-lg border border-navy-200 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy-950 shadow-sm backdrop-blur-md">
                  From {service.startingPrice}
                </span>
              )}

              {/* Bottom accent line */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-emerald-brand-600 transition-[width] duration-500 ease-out group-hover:w-full"
              />
            </div>

            {/* Body Content */}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-extrabold tracking-[-0.025em] text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700">
                {service.name}
              </h3>

              {service.description && (
                <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-navy-700">
                  {service.description}
                </p>
              )}

              {/* Specs Strip */}
              {(service.timeline || service.deliveryModel) && (
                <div className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-navy-200 bg-navy-50/80 p-3 sm:grid-cols-2">
                  {service.timeline && (
                    <div className="flex items-center gap-2 min-w-0">
                      <Clock className="size-3.5 shrink-0 text-emerald-brand-700" />
                      <span className="truncate text-xs font-semibold text-navy-800">
                        {service.timeline}
                      </span>
                    </div>
                  )}

                  {service.deliveryModel && (
                    <div className="flex items-center gap-2 min-w-0">
                      <Layers className="size-3.5 shrink-0 text-emerald-brand-700" />
                      <span className="truncate text-xs font-semibold text-navy-800">
                        {service.deliveryModel}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Tech Stack Tags */}
              {service.technologies.length > 0 && (
                <ul
                  className="mt-4 flex flex-wrap gap-1.5"
                  aria-label={`${service.name} technologies`}
                >
                  {service.technologies.map((tech) => (
                    <li key={tech}>
                      <Badge
                        variant="secondary"
                        className="rounded-md border-navy-200 bg-navy-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-navy-800"
                      >
                        {tech}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}

              {/* Footer Action */}
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-navy-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-navy-950 px-4 py-2 text-xs font-bold text-white shadow-xs transition-all duration-200 group-hover:bg-emerald-brand-600">
                    <span>Explore Service</span>
                    <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  <span className="font-mono text-[11px] font-bold text-navy-600">
                    SVC / {number}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card3D>
      </Link>
    </article>
  );
}
