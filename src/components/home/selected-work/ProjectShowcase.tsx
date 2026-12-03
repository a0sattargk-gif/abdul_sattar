"use client";

import Link from "next/link";
import { PrismicNextImage } from "@prismicio/next";
import { ArrowUpRight, Lock } from "lucide-react";
import {
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "framer-motion";

import Card3D from "@/components/3d/Card3D";
import type { FeaturedProject } from "@/types/selected-work";

interface ProjectCardProps {
  project: FeaturedProject;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const number = String(index + 1).padStart(2, "0");
  const isReversed = index % 2 === 1;

  const specs = [
    { label: "Scope", value: project.role },
    { label: "Client", value: project.clientType },
    { label: "Timeline", value: project.duration },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  return (
    <LazyMotion features={domAnimation}>
      <m.article
        initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.6,
          delay: shouldReduceMotion ? 0 : index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative"
      >
        <Link
          href={`/projects/${project.uid}`}
          aria-label={`View ${project.name} case study`}
          className="block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 focus-visible:ring-offset-4"
        >
          <Card3D maxTilt={4} scale={1.01} depth={14} glareOpacity={0.14}>
            <div className="relative overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_18px_48px_-14px_rgba(15,23,42,0.1)] transition-all duration-300 group-hover:border-emerald-brand-600/50 group-hover:shadow-[0_28px_65px_-14px_rgba(15,23,42,0.16),0_0_30px_-8px_rgba(5,150,105,0.14)]">
              <div className="grid items-stretch lg:grid-cols-12">
                {/* VISUAL STAGE WITH FLOATING BROWSER WINDOW */}
                <div
                  className={[
                    "relative flex items-center justify-center overflow-hidden bg-navy-50 p-5 sm:p-8 lg:col-span-6 lg:p-10",
                    isReversed ? "lg:order-last" : "",
                  ].join(" ")}
                >
                  {/* Architectural Subtle Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 cyber-grid opacity-55"
                  />

                  {/* Floating 3D Browser Mockup */}
                  <div className="relative z-10 w-full overflow-hidden rounded-2xl border border-navy-200/90 bg-white shadow-[0_20px_48px_-12px_rgba(15,23,42,0.22)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_60px_-12px_rgba(15,23,42,0.28)]">
                    {/* Deep Navy Browser Chrome Top Bar (30% Navy contrast anchor) */}
                    <div className="flex items-center justify-between gap-3 border-b border-navy-800 bg-navy-950 px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="size-2 rounded-full bg-navy-700" />
                        <span className="size-2 rounded-full bg-navy-700" />
                        <span className="size-2 rounded-full bg-navy-700" />
                      </div>

                      <div className="flex max-w-[200px] items-center gap-1.5 truncate rounded-md border border-navy-800 bg-navy-900 px-2.5 py-0.5 font-mono text-[10.5px] text-navy-200 sm:max-w-[240px]">
                        <Lock className="size-2.5 shrink-0 text-emerald-brand-600" />
                        <span className="truncate">
                          {project.liveUrl || `${project.uid}.app`}
                        </span>
                      </div>

                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-navy-300">
                        {number}
                      </span>
                    </div>

                    {/* Full-bleed Project Preview Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-100">
                      {project.thumbnail?.url ? (
                        <PrismicNextImage
                          field={project.thumbnail}
                          fill
                          sizes="(max-width: 1023px) 100vw, 48vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          fallbackAlt=""
                        />
                      ) : (
                        <div className="grid size-full place-items-center bg-navy-100 text-xs font-semibold text-navy-600">
                          Case Study Preview
                        </div>
                      )}

                      {/* Bottom emerald sweep accent */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[3px] w-0 bg-emerald-brand-600 transition-[width] duration-500 ease-out group-hover:w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* EDITORIAL CASE STUDY DETAILS PANEL */}
                <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                  {/* Giant Architectural Index Watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-5 select-none font-mono text-6xl font-black leading-none tracking-tighter text-navy-900/[0.045] sm:text-7xl"
                  >
                    {number}
                  </span>

                  <div>
                    {/* Eyebrow Badges */}
                    <div className="relative flex flex-wrap items-center gap-2.5">
                      {project.industry && (
                        <span className="inline-flex items-center rounded-lg border border-navy-200 bg-navy-950 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">
                          {project.industry}
                        </span>
                      )}

                      {project.status && (
                        <span className="inline-flex items-center rounded-lg border border-navy-200 bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-800">
                          {project.status}
                        </span>
                      )}
                    </div>

                    {/* Project Title */}
                    <h3 className="mt-5 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700 sm:text-3xl">
                      {project.name}
                    </h3>

                    {/* Summary */}
                    {project.description && (
                      <p className="mt-3.5 line-clamp-3 text-base leading-7 text-navy-700">
                        {project.description}
                      </p>
                    )}

                    {/* Structured Agency Spec Grid */}
                    {specs.length > 0 && (
                      <dl className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-navy-200 bg-navy-50/75 p-4 sm:grid-cols-3">
                        {specs.map((spec) => (
                          <div key={spec.label} className="min-w-0">
                            <dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy-600">
                              {spec.label}
                            </dt>
                            <dd className="mt-1 truncate text-xs font-bold text-navy-950 sm:text-sm">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  {/* Interactive Footer Action Bar */}
                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-navy-200 pt-5">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-navy-950 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 group-hover:bg-emerald-brand-600 group-hover:shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)]">
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy-600">
                      Case Study / {number}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card3D>
        </Link>
      </m.article>
    </LazyMotion>
  );
}
