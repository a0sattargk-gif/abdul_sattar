"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import {
  AnimatePresence,
  LazyMotion,
  domMax,
  m,
  useReducedMotion,
} from "framer-motion";

import { ABOUT_CAREER_JOURNEY } from "@/constants/about/journey";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function CareerJourney() {
  const content = ABOUT_CAREER_JOURNEY;
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = content.items;
  const activeItem = items[activeIndex] ?? items[0];
  const stepNumber = String(activeIndex + 1).padStart(2, "0");
  const totalSteps = String(items.length).padStart(2, "0");
  const progressPercent = ((activeIndex + 1) / items.length) * 100;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <LazyMotion features={domMax}>
      <section
        aria-labelledby="about-journey-heading"
        className="border-b border-navy-200 bg-navy-50/75 py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-emerald-brand-600" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                  {content.eyebrow}
                </p>
              </div>

              <h2
                id="about-journey-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl lg:text-4xl"
              >
                {content.title}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-navy-700 sm:text-base">
              {content.description}
            </p>
          </m.div>

          {/* Interactive 4-Stage Pipeline */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.08, ease: EASE_OUT }}
            className="mt-8"
          >
            {/* Horizontal Step Tabs with Framer Motion layoutId */}
            <div
              className="grid grid-cols-2 gap-2.5 lg:grid-cols-4"
              role="tablist"
              aria-label="Delivery stages"
            >
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                const code = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 ${
                      isActive
                        ? "border-navy-950 text-white shadow-[0_14px_30px_-12px_rgba(15,23,42,0.28)]"
                        : "border-navy-200 bg-white text-navy-800 hover:border-navy-400"
                    }`}
                  >
                    {isActive && (
                      <m.span
                        layoutId="journey-active-pill"
                        aria-hidden="true"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 bg-navy-950"
                      />
                    )}

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold tracking-[0.14em] ${
                          isActive ? "text-emerald-brand-400" : "text-emerald-brand-700"
                        }`}
                      >
                        {code}
                      </span>
                      <span
                        className={`hidden font-mono text-[10.5px] font-semibold sm:inline ${
                          isActive ? "text-navy-300" : "text-navy-500"
                        }`}
                      >
                        {item.role}
                      </span>
                    </div>

                    <h3
                      className={`relative z-10 mt-1.5 text-sm font-extrabold tracking-tight sm:text-base ${
                        isActive ? "text-white" : "text-navy-950"
                      }`}
                    >
                      {item.title}
                    </h3>

                    {isActive && (
                      <m.span
                        layoutId="journey-active-bar"
                        aria-hidden="true"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-emerald-brand-500"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Unified 12-Column Stage Showcase Card */}
            <div className="mt-4 grid overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_22px_55px_-18px_rgba(15,23,42,0.1)] lg:grid-cols-12">
              {/* Left Dark Contrast Anchor Panel */}
              <div className="relative flex flex-col justify-between overflow-hidden bg-navy-950 p-6 text-white sm:p-8 lg:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 cyber-grid opacity-20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 size-48 rounded-full bg-emerald-brand-600/15 blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 select-none font-mono text-7xl font-black leading-none tracking-tighter text-white/[0.05]"
                >
                  {stepNumber}
                </span>

                <AnimatePresence mode="wait">
                  <m.div
                    key={activeItem.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="relative z-10"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg bg-emerald-brand-600/20 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-brand-300">
                        {activeItem.period}
                      </span>
                      <span className="font-mono text-xs font-semibold text-navy-300">
                        {activeItem.role}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-[1.65rem]">
                      {activeItem.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-navy-200 sm:text-base">
                      {activeItem.description}
                    </p>
                  </m.div>
                </AnimatePresence>

                {/* Progress Bar & Step Controls */}
                <div className="relative z-10 mt-8 border-t border-navy-800 pt-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold text-navy-300">
                        <span>STAGE PROGRESS</span>
                        <span className="text-white">
                          {stepNumber} / {totalSteps}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy-800">
                        <m.div
                          className="h-full rounded-full bg-emerald-brand-500"
                          initial={false}
                          animate={{ width: `${progressPercent}%` }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.35, ease: EASE_OUT }
                          }
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous stage"
                        className="grid size-9 place-items-center rounded-xl border border-navy-700 bg-navy-900 text-white transition hover:border-emerald-brand-500/60 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-500"
                      >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next stage"
                        className="grid size-9 place-items-center rounded-xl border border-navy-700 bg-navy-900 text-white transition hover:border-emerald-brand-500/60 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-500"
                      >
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Deliverables & Stack Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeItem.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-brand-700">
                        Key Deliverables
                      </h4>

                      <ul className="mt-3.5 space-y-2.5" role="list">
                        {activeItem.highlights.map((highlight, idx) => (
                          <m.li
                            key={highlight}
                            initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.24,
                              delay: shouldReduceMotion ? 0 : idx * 0.06,
                              ease: EASE_OUT,
                            }}
                            className="flex items-center gap-3 rounded-xl border border-navy-200/80 bg-navy-50/70 px-3.5 py-2.5 text-sm font-semibold text-navy-900"
                          >
                            <span
                              aria-hidden="true"
                              className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-brand-600 text-white"
                            >
                              <Check className="size-3" strokeWidth={2.5} />
                            </span>
                            <span>{highlight}</span>
                          </m.li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-navy-200/80 pt-4">
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy-600">
                        Core Stack
                      </h4>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {activeItem.technologies.map((tech, idx) => (
                          <m.span
                            key={tech}
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.2,
                              delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.04,
                              ease: EASE_OUT,
                            }}
                            className="inline-flex items-center rounded-lg border border-navy-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-navy-800 shadow-2xs"
                          >
                            {tech}
                          </m.span>
                        ))}
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
