"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "framer-motion";

import { HOME_ABOUT_CONTENT } from "@/constants/home/about";
import TechStackMarquee from "./TechStackMarquee";

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const content = HOME_ABOUT_CONTENT;

  return (
    <LazyMotion features={domAnimation}>
      <section
        aria-labelledby="home-about-heading"
        className="relative overflow-hidden border-b border-navy-200 bg-navy-50 py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="cyber-dots pointer-events-none absolute inset-0 opacity-35"
        />

        {/* Full-Container Balanced Editorial Header */}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {/* Top Bar: Eyebrow Left + Live Status Right */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy-200 pb-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-emerald-brand-600"
                />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                  {content.eyebrow}
                </p>
              </div>

              <div className="inline-flex items-center rounded-full border border-navy-200 bg-white px-3.5 py-1 text-xs font-bold text-navy-900 shadow-xs">
                <span>{content.statusText}</span>
              </div>
            </div>

            {/* Balanced 7 / 5 Grid Across Full Container Width */}
            <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left (7 Cols): Agency Heading & Description */}
              <div className="lg:col-span-7">
                <h2
                  id="home-about-heading"
                  className="text-3xl font-extrabold leading-[1.15] tracking-[-0.03em] text-navy-950 sm:text-4xl lg:text-[2.65rem]"
                >
                  {content.title}{" "}
                  <span className="text-emerald-brand-600">
                    {content.highlightedText}
                  </span>
                </h2>

                <p className="mt-4 text-base leading-relaxed text-navy-700 sm:text-lg">
                  {content.brief}
                </p>
              </div>

              {/* Right (5 Cols): Balanced Studio Metrics + Primary Action */}
              <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                <div className="grid grid-cols-3 divide-x divide-navy-200 rounded-2xl border border-navy-200 bg-white p-4 text-center shadow-[0_12px_30px_-14px_rgba(15,23,42,0.1)] sm:p-5">
                  {content.stats.map((stat) => (
                    <div key={stat.label} className="px-2">
                      <div className="font-mono text-lg font-extrabold tracking-tight text-navy-950 sm:text-xl">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-emerald-brand-700">
                        {stat.label}
                      </div>
                      <div className="mt-0.5 hidden text-[11px] font-medium text-navy-500 sm:block">
                        {stat.sublabel}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-navy-200 bg-white px-5 py-3.5 shadow-xs">
                  <span className="text-xs font-semibold text-navy-600 sm:text-sm">
                    Dedicated product engineering pods
                  </span>

                  <Link
                    href={content.action.href}
                    aria-label={content.action.ariaLabel}
                    className="group inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl bg-navy-950 px-5 py-2 text-sm font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-600 hover:shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600"
                  >
                    <span>{content.action.label}</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </m.div>

          {/* Marquee Section Divider Header */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-navy-200/80 pt-5 text-xs font-bold uppercase tracking-[0.18em] text-navy-600">
            <span>Technologies &amp; Architecture We Ship With</span>

            <span className="font-mono text-[11px] text-navy-500">
              {content.technologies.length} Core Technologies
            </span>
          </div>
        </div>

        {/* Full-Bleed Autoplay Technology Stacks (No White Fade Edges) */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.55,
            delay: shouldReduceMotion ? 0 : 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mt-5 w-full"
        >
          <TechStackMarquee technologies={content.technologies} />
        </m.div>
      </section>
    </LazyMotion>
  );
}
