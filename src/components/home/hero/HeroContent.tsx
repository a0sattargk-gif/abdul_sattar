import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { HomeHeroContent } from "@/types/home";

interface HeroContentProps {
  content: HomeHeroContent;
}

export default function HeroContent({ content }: HeroContentProps) {
  return (
    <div className="relative mx-auto flex flex-col items-center text-center">
      {/* <Badge
        variant="outline"
        className="inline-flex items-center gap-2 border-emerald-brand-400/40 bg-navy-950/75 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_-6px_rgba(16,185,129,0.4)] backdrop-blur-md"
      >
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-emerald-brand-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
        />
        <span>{content.eyebrow}</span>
      </Badge> */}

      <h1
        id="home-hero-heading"
        className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(2,6,23,0.85)] sm:text-5xl lg:text-6xl"
      >
        {content.title}{" "}
        <span className="bg-gradient-to-r from-emerald-brand-300 via-emerald-brand-400 to-cyan-300 bg-clip-text text-transparent">
          {content.highlightedText}
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
        {content.description}
      </p>

      <div className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
        <Button
          asChild
          size="lg"
          variant="emerald"
          className="group min-h-12 w-full rounded-xl bg-emerald-brand-600 px-8 font-bold text-white shadow-[0_14px_32px_-8px_rgba(16,185,129,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-500 hover:shadow-[0_18px_36px_-8px_rgba(16,185,129,0.6)] sm:w-auto"
        >
          <Link
            href={content.primaryAction.href}
            aria-label={content.primaryAction.ariaLabel}
          >
            {content.primaryAction.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Button>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="min-h-12 w-full rounded-xl border-white/25 bg-white/10 px-8 font-bold text-white shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-brand-400/60 hover:bg-white/15 hover:text-white sm:w-auto"
        >
          <Link
            href={content.secondaryAction.href}
            aria-label={content.secondaryAction.ariaLabel}
          >
            {content.secondaryAction.label}
          </Link>
        </Button>
      </div>

      {/* Studio Capability Expression Strip */}
      {/* <ul
        aria-label="Core studio capabilities"
        className="mt-14 grid w-full grid-cols-1 gap-3.5 text-left sm:grid-cols-2 lg:grid-cols-4"
      >
        {content.pillars.map((pillar) => (
          <li
            key={pillar.title}
            className="rounded-2xl border border-white/15 bg-navy-950/75 px-5 py-4 backdrop-blur-md transition-colors duration-200 hover:border-emerald-brand-400/50"
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-emerald-brand-400"
              />
              <span className="text-sm font-bold tracking-tight text-white">
                {pillar.title}
              </span>
            </div>
            <p className="mt-1.5 font-mono text-xs text-emerald-brand-300/90">
              {pillar.detail}
            </p>
          </li>
        ))}
      </ul> */}
    </div>
  );
}
