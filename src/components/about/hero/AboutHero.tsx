import AboutHeroContent from "@/components/about/hero/AboutHeroContent";

import { ABOUT_HERO_CONTENT } from "@/constants/about/hero";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden border-b border-navy-200 bg-white py-14 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cyber-grid opacity-60"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AboutHeroContent content={ABOUT_HERO_CONTENT} />
      </div>
    </section>
  );
}
