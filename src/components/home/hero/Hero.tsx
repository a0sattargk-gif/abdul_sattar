import Image from "next/image";

import HeroContent from "@/components/home/hero/HeroContent";
import { HOME_HERO_CONTENT } from "@/constants/home/hero";

export default function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden border-b border-navy-200 bg-white"
    >
      {/* Generated Agency Architectural Background Image + Layered Overlays */}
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
          className="object-cover object-center"
        />

        {/* Soft white radial spotlight overlay behind hero text for WCAG AAA readability */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.92)_22%,rgba(255,255,255,0.58)_68%,rgba(255,255,255,0.75)_100%)]" />

        {/* Top & bottom subtle edge blend overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-transparent to-white/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <HeroContent content={HOME_HERO_CONTENT} />
      </div>
    </section>
  );
}
