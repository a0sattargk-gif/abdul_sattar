import AboutHeroContent from "@/components/about/hero/AboutHeroContent";
import AboutHeroVisual from "@/components/about/hero/AboutHeroVisual";

import { ABOUT_HERO_CONTENT } from "@/constants/about/hero";

export default function AboutHero() {
  const content = ABOUT_HERO_CONTENT;

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden border-b border-navy-200 bg-white py-14 sm:py-18 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cyber-grid opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <AboutHeroContent content={content} />
          <AboutHeroVisual
            pillars={content.studioPillars}
            statusBadge={content.statusBadge}
          />
        </div>
      </div>
    </section>
  );
}
