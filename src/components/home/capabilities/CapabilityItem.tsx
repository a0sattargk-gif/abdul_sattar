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

  const specs = [
    service.timeline
      ? { label: "Timeline", value: service.timeline, icon: Clock }
      : null,
    service.deliveryModel
      ? { label: "Delivery", value: service.deliveryModel, icon: Layers }
      : null,
  ].filter(
    (item): item is { label: string; value: string; icon: typeof Clock } =>
      item !== null,
  );

  return (
    <article className="group h-full">
      <Link
        href={`/services/${service.uid}`}
        aria-label={`Learn more about ${service.name}`}
        className="block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-950 focus-visible:ring-offset-4"
      >
        <Card3D
          maxTilt={6}
          scale={1.015}
          depth={14}
          glareOpacity={0}
          className="h-full"
        >
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_14px_38px_-12px_rgba(15,23,42,0.09)] transition-all duration-300 group-hover:border-navy-400 group-hover:shadow-[0_24px_55px_-14px_rgba(15,23,42,0.16)]">
            {/* Visual Thumbnail / Graphic Header */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-navy-200 bg-navy-950">
              {service.image?.url ? (
                <>
                  <PrismicNextImage
                    field={service.image}
                    fill
                    sizes="(max-width: 639px) 88vw, (max-width: 767px) 50vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackAlt=""
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/10 to-navy-950/20"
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
                className="absolute left-3.5 top-3.5 z-10 inline-flex items-center rounded-xl border border-white/15 bg-navy-950/90 px-3 py-1 font-mono text-xs font-bold tracking-[0.14em] text-white shadow-sm backdrop-blur-md"
              >
                {number}
              </span>

              {/* Starting Price Pill if configured */}
              {service.startingPrice && (
                <span className="absolute right-3.5 top-3.5 z-10 inline-flex items-center rounded-xl border border-navy-200/90 bg-white/95 px-3 py-1 text-[11px] font-bold text-navy-950 shadow-sm backdrop-blur-md">
                  From {service.startingPrice}
                </span>
              )}

              {/* Bottom accent line */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-navy-950 transition-[width] duration-500 ease-out group-hover:w-full"
              />
            </div>

            {/* Body Content */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="text-xl font-extrabold leading-snug tracking-[-0.025em] text-navy-950 transition-colors duration-200 group-hover:text-navy-700">
                {service.name}
              </h3>

              {service.description && (
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-navy-600">
                  {service.description}
                </p>
              )}

              {/* Specs Strip */}
              {specs.length > 0 && (
                <dl className="mt-3.5 divide-y divide-navy-200/80 overflow-hidden rounded-xl border border-navy-200/90 bg-navy-50/75">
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

              {/* Tech Stack Tags */}
              {service.technologies.length > 0 && (
                <ul
                  className="mt-3 flex flex-wrap gap-1.5"
                  aria-label={`${service.name} technologies`}
                >
                  {service.technologies.map((tech) => (
                    <li key={tech}>
                      <Badge
                        variant="outline"
                        className="rounded-md border-navy-200 bg-navy-100/70 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-navy-800"
                      >
                        {tech}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}

              {/* Footer Action */}
              <div className="mt-auto pt-3.5">
                <div className="flex items-center justify-between gap-3 border-t border-navy-200/80 pt-3">
                  <span className="text-sm font-bold text-navy-950 transition-colors duration-200 group-hover:text-navy-700">
                    Explore Service
                  </span>

                  <span className="flex size-8 items-center justify-center rounded-full border border-navy-200 bg-navy-50 text-navy-900 transition-all duration-200 group-hover:border-navy-950 group-hover:bg-navy-950 group-hover:text-white">
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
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
