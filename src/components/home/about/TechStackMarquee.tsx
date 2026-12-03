"use client";

import type { TechItem } from "@/types/home/about";
import { TechIcon } from "./TechIcons";

interface TechStackMarqueeProps {
  technologies: TechItem[];
}

interface MarqueeRowProps {
  items: TechItem[];
  direction: "left" | "right";
}

function TechChip({ tech }: { tech: TechItem }) {
  return (
    <div className="group flex min-w-[220px] shrink-0 items-center gap-3.5 rounded-2xl border border-navy-200 bg-white px-4 py-3.5 shadow-[0_8px_22px_-10px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-brand-500/50 hover:shadow-[0_14px_28px_-10px_rgba(5,150,105,0.2)]">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-navy-200/80 bg-navy-50/90 p-2 shadow-xs transition-colors duration-300 group-hover:border-emerald-brand-400/60 group-hover:bg-emerald-brand-50/50">
        <TechIcon name={tech.name} className="size-7" />
      </div>

      <div className="min-w-0">
        <div className="whitespace-nowrap text-sm font-bold tracking-tight text-navy-950">
          {tech.name}
        </div>
        {tech.highlight && (
          <div className="whitespace-nowrap text-xs font-medium text-navy-600">
            {tech.highlight}
          </div>
        )}
      </div>
    </div>
  );
}

function MarqueeRow({ items, direction }: MarqueeRowProps) {
  const animationClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="marquee-track relative w-full overflow-hidden py-1.5">
      <div
        className={`flex w-max will-change-transform ${animationClass} motion-reduce:w-full motion-reduce:animate-none`}
      >
        <div className="flex shrink-0 items-stretch gap-4 pr-4 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0">
          {items.map((tech) => (
            <TechChip key={tech.name} tech={tech} />
          ))}
        </div>

        <div
          aria-hidden="true"
          className="flex shrink-0 items-stretch gap-4 pr-4 motion-reduce:hidden"
        >
          {items.map((tech) => (
            <TechChip key={`${tech.name}-clone`} tech={tech} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TechStackMarquee({
  technologies,
}: TechStackMarqueeProps) {
  const midpoint = Math.ceil(technologies.length / 2);
  const firstRow = technologies.slice(0, midpoint);
  const secondRow = technologies.slice(midpoint);

  return (
    <div className="space-y-3" aria-label="Technology stack showcase">
      <MarqueeRow items={firstRow} direction="left" />
      {secondRow.length > 0 && <MarqueeRow items={secondRow} direction="right" />}
    </div>
  );
}
