import type { Metadata } from "next";

import AboutCTA from "@/components/about/cta/AboutCTA";
import StudioEngagement from "@/components/about/engagement/StudioEngagement";
import AboutHero from "@/components/about/hero/AboutHero";
import CareerJourney from "@/components/about/journey/CareerJourney";
import CoreStrengths from "@/components/about/strengths/CoreStrengths";
import JsonLdScript from "@/components/shared/JsonLdScript";
import { buildAboutJsonLd } from "@/lib/seo/jsonLd";

export const metadata: Metadata = {
  title: "About Our Agency",
  description:
    "Discover how Sattar Web Studio partners with founders and enterprises to architect scalable Next.js, SaaS, Shopify, WordPress, and cloud systems.",

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About Our Agency | Sattar Web Studio",
    description:
      "Senior-led software engineering, full-cycle product delivery, Shopify & WordPress solutions, and cloud infrastructure by Sattar Web Studio.",
    type: "website",
    url: "/about",
    images: [
      {
        url: "/images/Sattar%20WebStudio%20Tech%20Logo.webp",
        width: 1672,
        height: 941,
        alt: "Sattar Web Studio Digital Product & Software Engineering Agency",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLdScript data={buildAboutJsonLd()} />
      <AboutHero />
      <CareerJourney />
      <CoreStrengths />
      <StudioEngagement />
      <AboutCTA />
    </>
  );
}
