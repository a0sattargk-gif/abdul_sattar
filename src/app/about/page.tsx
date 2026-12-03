import type { Metadata } from "next";

import AboutCTA from "@/components/about/cta/AboutCTA";
import StudioEngagement from "@/components/about/engagement/StudioEngagement";
import AboutHero from "@/components/about/hero/AboutHero";
import CareerJourney from "@/components/about/journey/CareerJourney";
import CoreStrengths from "@/components/about/strengths/CoreStrengths";

export const metadata: Metadata = {
  title: "About Sattar Web Studio | Software Engineering & Digital Product Agency",
  description:
    "Discover how Sattar Web Studio partners with ambitious founders and enterprises to architect scalable Next.js, SaaS, Shopify, WordPress, and cloud systems.",

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About Sattar Web Studio | Digital Product & Engineering Agency",
    description:
      "Senior-led software engineering, full-cycle product delivery, Shopify & WordPress solutions, and cloud infrastructure by Sattar Web Studio.",
    type: "website",
    url: "/about",
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: "Sattar Web Studio Digital Product & Software Engineering Agency",
      },
    ],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://sattarwebstudio.com/#service",
      name: "Sattar Web Studio",
      alternateName: "Sattar Web Studio Agency",
      description:
        "Senior-led software engineering agency building scalable SaaS platforms, custom Next.js web apps, Shopify storefronts, WordPress sites, and cloud infrastructure.",
      url: "https://sattarwebstudio.com",
      logo: "https://sattarwebstudio.com/images/logo.png",
      knowsAbout: [
        "Software Architecture",
        "Full-Stack Web Development",
        "System Design",
        "React",
        "Next.js",
        "Node.js",
        "NestJS",
        "TypeScript",
        "Shopify",
        "WordPress",
        "PostgreSQL",
        "Cloud Infrastructure",
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutHero />
      <CareerJourney />
      <CoreStrengths />
      <StudioEngagement />
      <AboutCTA />
    </>
  );
}
