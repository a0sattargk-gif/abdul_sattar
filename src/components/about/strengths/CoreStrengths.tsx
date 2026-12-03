"use client";

import { useState } from "react";
import { LazyMotion, domMax, m, useReducedMotion } from "framer-motion";

import StrengthCard from "@/components/about/strengths/StrengthCard";
import { ABOUT_CORE_STRENGTHS } from "@/constants/about/strengths";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function CoreStrengths() {
  const content = ABOUT_CORE_STRENGTHS;
  const shouldReduceMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const strengths = [...content.items].sort(
    (firstItem, secondItem) => firstItem.order - secondItem.order,
  );

  return (
    <LazyMotion features={domMax}>
      <section
        aria-labelledby="about-strengths-heading"
        className="border-b border-navy-200 bg-white py-12 sm:py-16 lg:py-20"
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
                <span aria-hidden="true" className="h-px w-8 bg-emerald-brand-600" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                  {content.eyebrow}
                </p>
              </div>

              <h2
                id="about-strengths-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl lg:text-4xl"
              >
                {content.title}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-navy-700 sm:text-base">
              {content.description}
            </p>
          </m.div>

          <div
            className="mt-8 grid gap-4 md:grid-cols-2 lg:gap-5"
            onMouseLeave={() => setHoveredId(null)}
          >
            {strengths.map((item, idx) => (
              <StrengthCard
                key={item.id}
                item={item}
                index={idx}
                isHovered={hoveredId === item.id}
                onHover={() => setHoveredId(item.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
