"use client";

import { m, useReducedMotion } from "framer-motion";
import type { StrengthIconName, StrengthItem } from "@/types/about";

interface StrengthCardProps {
  item: StrengthItem;
  index: number;
  isHovered: boolean;
  onHover: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function StrengthCard({
  item,
  index,
  isHovered,
  onHover,
}: StrengthCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const code = String(item.order).padStart(2, "0");

  return (
    <m.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.45,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: EASE_OUT,
      }}
      onMouseEnter={onHover}
      onFocus={onHover}
      className="group relative flex h-full overflow-hidden rounded-2xl border border-navy-200 bg-white p-5 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] transition-colors duration-200 hover:border-navy-300 sm:p-6"
    >
      {/* Shared Framer Motion Hover Highlight */}
      {isHovered && (
        <m.span
          layoutId="strength-hover-surface"
          aria-hidden="true"
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 320, damping: 30 }
          }
          className="pointer-events-none absolute inset-0 rounded-2xl border border-emerald-brand-500/35 bg-gradient-to-br from-emerald-brand-50/45 via-white to-navy-50/60"
        />
      )}

      <div className="relative z-10 flex w-full flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
        {/* Left Icon & Index Rail */}
        <div className="flex items-center justify-between sm:flex-col sm:items-center sm:gap-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-950 text-white shadow-xs transition-colors duration-200 group-hover:bg-emerald-brand-600">
            <StrengthIcon icon={item.icon} />
          </div>

          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-navy-200 transition-colors duration-200 group-hover:bg-emerald-brand-300 sm:block"
          />

          <span className="font-mono text-xs font-bold tracking-[0.14em] text-navy-400 transition-colors duration-200 group-hover:text-emerald-brand-700">
            {code}
          </span>
        </div>

        {/* Right Content Area */}
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <h3 className="text-lg font-extrabold tracking-tight text-navy-950 sm:text-xl">
              {item.title}
            </h3>

            <p className="mt-1.5 text-sm leading-relaxed text-navy-700">
              {item.description}
            </p>
          </div>

          <ul
            className="mt-4 flex flex-wrap gap-1.5 border-t border-navy-200/75 pt-3.5"
            aria-label={`${item.title} standards`}
          >
            {item.points.map((point) => (
              <li
                key={point}
                className="rounded-lg border border-navy-200/80 bg-navy-50/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-navy-800 transition-colors duration-200 group-hover:border-emerald-brand-200 group-hover:bg-white"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </m.article>
  );
}

interface StrengthIconProps {
  icon: StrengthIconName;
}

function StrengthIcon({ icon }: StrengthIconProps) {
  switch (icon) {
    case "full-stack":
      return <FullStackIcon />;

    case "architecture":
      return <ArchitectureIcon />;

    case "system-design":
      return <SystemDesignIcon />;

    case "delivery":
      return <DeliveryIcon />;

    default:
      return null;
  }
}

function FullStackIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
      <path
        d="m12 3 8 4-8 4-8-4 8-4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m4 12 8 4 8-4M4 17l8 4 8-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArchitectureIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
      <rect
        x="9"
        y="3"
        width="6"
        height="5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="3"
        y="16"
        width="6"
        height="5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="15"
        y="16"
        width="6"
        height="5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 8v4m0 0H6v4m6-4h6v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SystemDesignIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
      <rect x="2" y="3" width="20" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="2" y="10" width="20" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="2" y="17" width="20" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6" cy="5.5" r="1" fill="currentColor" />
      <circle cx="6" cy="12.5" r="1" fill="currentColor" />
      <circle cx="6" cy="19.5" r="1" fill="currentColor" />
      <path d="M16 5.5h2M16 12.5h2M16 19.5h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function DeliveryIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
      <path
        d="M12 3v12m0-12-5 5m5-5 5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 14v5h14v-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
