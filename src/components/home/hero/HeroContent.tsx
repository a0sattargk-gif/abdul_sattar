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
    <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
      <Badge
        variant="outline"
        className="border-navy-200 bg-white/95 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-navy-950 shadow-xs backdrop-blur-sm"
      >
        {content.eyebrow}
      </Badge>

      <h1
        id="home-hero-heading"
        className="mt-6 max-w-3xl text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-navy-950 sm:text-4xl lg:text-5xl"
      >
        {content.title}{" "}
        <span className="text-emerald-brand-600">
          {content.highlightedText}
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-7 text-navy-700 sm:text-lg sm:leading-8">
        {content.description}
      </p>

      <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
        <Button
          asChild
          size="lg"
          variant="default"
          className="group min-h-12 w-full rounded-xl bg-emerald-brand-600 px-7 font-bold text-white shadow-[0_12px_28px_-6px_rgba(5,150,105,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700 hover:shadow-[0_16px_34px_-6px_rgba(5,150,105,0.55)] sm:w-auto"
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
          className="min-h-12 w-full rounded-xl border-navy-200 bg-white/90 px-7 font-bold text-navy-900 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-300 hover:bg-navy-50 hover:text-navy-950 sm:w-auto"
        >
          <Link
            href={content.secondaryAction.href}
            aria-label={content.secondaryAction.ariaLabel}
          >
            {content.secondaryAction.label}
          </Link>
        </Button>
      </div>
    </div>
  );
}
