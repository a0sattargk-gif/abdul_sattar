import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { ArrowUpRight, Lock } from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import type { ProjectDocument } from "../../../../prismicio-types";

interface ProjectCardProps {
  project: ProjectDocument;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const title = project.data.project_name || "Untitled project";

  const description =
    project.data.project_description || "Project details are being prepared.";

  const imageField = project.data.card_thumnail?.url
    ? project.data.card_thumnail
    : project.data.hero_banner;

  const liveDomain =
    isFilled.link(project.data.live_url) &&
    "url" in project.data.live_url &&
    typeof project.data.live_url.url === "string"
      ? project.data.live_url.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : `${project.uid || "case-study"}.app`;

  const specs = [
    { label: "Scope", value: project.data.role },
    { label: "Client", value: project.data.client_type },
    { label: "Timeline", value: project.data.duration },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  return (
    <Card3D className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_14px_38px_-12px_rgba(15,23,42,0.09)] transition-all duration-300 hover:border-emerald-brand-600/50 hover:shadow-[0_24px_55px_-14px_rgba(15,23,42,0.16)]">
      {/* Visual Stage with Floating Browser Mockup */}
      <Link
        href={`/projects/${project.uid}`}
        aria-label={`View ${title} case study`}
        className="relative block overflow-hidden bg-navy-50 p-4 sm:p-5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 cyber-grid opacity-55"
        />

        <div className="relative z-10 overflow-hidden rounded-2xl border border-navy-200 bg-white shadow-[0_16px_38px_-10px_rgba(15,23,42,0.2)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
          {/* Mini Deep-Navy Browser Chrome Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-navy-800 bg-navy-950 px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-navy-700" />
              <span className="size-2 rounded-full bg-navy-700" />
              <span className="size-2 rounded-full bg-navy-700" />
            </div>

            <div className="flex max-w-[180px] items-center gap-1.5 truncate rounded border border-navy-800 bg-navy-900 px-2 py-0.5 font-mono text-[10px] text-navy-200">
              <Lock className="size-2.5 shrink-0 text-emerald-brand-600" />
              <span className="truncate">{liveDomain}</span>
            </div>

            <span className="size-2" aria-hidden="true" />
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-100">
            {imageField?.url ? (
              <PrismicNextImage
                field={imageField}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                fallbackAlt=""
              />
            ) : (
              <div className="grid size-full place-items-center bg-navy-100">
                <span className="text-sm font-semibold text-navy-600">
                  Project preview
                </span>
              </div>
            )}

            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[3px] w-0 bg-emerald-brand-600 transition-[width] duration-500 ease-out group-hover:w-full"
            />
          </div>
        </div>
      </Link>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {project.data.industry && (
            <span className="inline-flex items-center rounded-md border border-navy-200 bg-navy-950 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
              {project.data.industry}
            </span>
          )}

          {project.data.status && (
            <span className="inline-flex items-center rounded-md border border-navy-200 bg-navy-50 px-2.5 py-0.5 text-[11px] font-semibold text-navy-800">
              {project.data.status}
            </span>
          )}
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700">
          <Link
            href={`/projects/${project.uid}`}
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600"
          >
            {title}
          </Link>
        </h2>

        <p className="mt-3 line-clamp-3 text-sm leading-7 text-navy-700">
          {description}
        </p>

        {specs.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 gap-2.5 rounded-xl border border-navy-200 bg-navy-50/70 p-3 sm:grid-cols-3">
            {specs.map((spec) => (
              <div key={spec.label} className="min-w-0">
                <dt className="text-[10px] font-bold uppercase tracking-wider text-navy-600">
                  {spec.label}
                </dt>
                <dd className="mt-0.5 truncate text-xs font-bold text-navy-950">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto pt-6">
          <div className="border-t border-navy-100 pt-5">
            <Link
              href={`/projects/${project.uid}`}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-950 px-4 py-2 text-xs font-bold text-white shadow-xs transition-all duration-200 group-hover:bg-emerald-brand-600"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </Card3D>
  );
}
