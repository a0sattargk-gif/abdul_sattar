import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AboutHeroContent as AboutHeroContentType } from "@/types/about";

interface AboutHeroContentProps {
  content: AboutHeroContentType;
}

export default function AboutHeroContent({ content }: AboutHeroContentProps) {
  return (
    <div>
      <div className="inline-flex items-center rounded-full border border-navy-200 bg-navy-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
        {content.eyebrow}
      </div>

      <h1
        id="about-hero-heading"
        className="mt-5 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl"
      >
        {content.title}{" "}
        <span className="text-emerald-brand-600">
          {content.highlightedText}
        </span>
      </h1>

      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-navy-700 sm:text-lg">
        {content.description}
      </p>

      {/* Action Buttons */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
        <Link
          href={content.primaryAction.href}
          aria-label={content.primaryAction.ariaLabel}
          className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.4)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600"
        >
          {content.primaryAction.label}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>

        <Link
          href={content.secondaryAction.href}
          aria-label={content.secondaryAction.ariaLabel}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-navy-200 bg-white px-6 py-2.5 text-sm font-semibold text-navy-900 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-navy-300 hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600"
        >
          {content.secondaryAction.label}
        </Link>
      </div>

      {/* Compact Proof Metrics Bar */}
      <dl className="mx-auto mt-9 grid max-w-2xl grid-cols-3 divide-x divide-navy-200 rounded-2xl border border-navy-200 bg-navy-50/80 py-3.5 text-center shadow-2xs">
        {content.stats.map((stat) => (
          <div key={stat.id} className="px-3 sm:px-5">
            <dd className="font-mono text-lg font-extrabold tracking-tight text-navy-950 sm:text-2xl">
              {stat.value}
            </dd>
            <dt className="mt-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-emerald-brand-700">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
