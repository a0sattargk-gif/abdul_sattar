import Link from "next/link";
import { PrismicNextImage } from "@prismicio/next";
import { ArrowRight } from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ServiceDocument } from "../../../prismicio-types";

interface ServiceCardProps {
  service: ServiceDocument;
  priority?: boolean;
}

export default function ServiceCard({
  service,
  priority = false,
}: ServiceCardProps) {
  const title = service.data.service_name || "Untitled service";

  const description =
    service.data.short_description || "Service details are being updated.";

  const cardImage = service.data.card_image?.url
    ? service.data.card_image
    : service.data.hero_image;

  return (
    <Card3D className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_14px_35px_-12px_rgba(15,23,42,0.08)] transition-all duration-300 hover:border-emerald-brand-500/50 hover:shadow-[0_24px_55px_-14px_rgba(15,23,42,0.16)]">
      <Link
        href={`/services/${service.uid}`}
        aria-label={`View ${title} service`}
        className="relative block aspect-[16/10] overflow-hidden bg-navy-100"
      >
        <PrismicNextImage
          field={cardImage}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
          fallbackAlt=""
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent"
        />

        {service.data.status && (
          <div className="absolute bottom-4 left-4 z-20">
            <span className="inline-flex items-center rounded-full border border-navy-200 bg-white/95 px-3 py-1 text-xs font-semibold text-navy-950 shadow-sm backdrop-blur-md">
              {service.data.status}
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h2 className="text-2xl font-bold tracking-tight text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700">
          <Link
            href={`/services/${service.uid}`}
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600"
          >
            {title}
          </Link>
        </h2>

        <p className="mt-3 text-sm leading-7 text-navy-700">
          {description}
        </p>

        {service.data.technologies.length > 0 && (
          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label={`${title} technologies`}
          >
            {service.data.technologies.slice(0, 4).map((item) =>
              item.technology ? (
                <li key={item.technology}>
                  <Badge
                    variant="secondary"
                    className="border-navy-200 bg-navy-50 text-navy-800 hover:text-navy-950"
                  >
                    {item.technology}
                  </Badge>
                </li>
              ) : null,
            )}
          </ul>
        )}

        <div className="mt-auto pt-7">
          <Button
            asChild
            variant="ghost"
            className="group/link -ml-4 px-4 font-bold text-emerald-brand-700 hover:bg-emerald-brand-50 hover:text-emerald-brand-800"
          >
            <Link href={`/services/${service.uid}`}>
              View Service
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </Card3D>
  );
}
