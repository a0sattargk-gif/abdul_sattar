import Image from "next/image";

import HeroContent from "@/components/home/hero/HeroContent";
import { HOME_HERO_CONTENT } from "@/constants/home/hero";

export default function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden border-b border-navy-800 bg-navy-950"
    >
      {/* Bespoke Deep-Navy Architectural Background + Contrast Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />

        {/* Subtle radial dark vignette keeping center calm for crisp text contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,6,23,0.52)_0%,rgba(2,6,23,0.72)_72%,rgba(2,6,23,0.92)_100%)]" />

        {/* Bottom grounding gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/55 via-transparent to-navy-950/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <HeroContent content={HOME_HERO_CONTENT} />
      </div>
    </section>
  );
}
