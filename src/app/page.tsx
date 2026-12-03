import type { Metadata } from "next";
// sattar
import FAQSection from "@/components/home/faq/FAQSection";
import Hero from "@/components/home/hero/Hero";
import SelectedWorkSection from "@/components/home/selected-work/SelectedWorkSection";
import CapabilitiesSection from "@/components/home/capabilities/CapabilitiesSection";
import AboutSection from "@/components/home/about/AboutSection";
import CTASection from "@/components/home/cta/CTASection";
import JsonLdScript from "@/components/shared/JsonLdScript";
import { buildHomeJsonLd } from "@/lib/seo/jsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Sattar Web Studio | Digital Product & Engineering Agency",
  },

  description:
    "Full-cycle software engineering agency building scalable web platforms, Shopify & WordPress solutions, mobile apps, APIs, and cloud systems.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Sattar Web Studio | Digital Product & Engineering Agency",
    description:
      "Full-cycle digital product and software engineering agency delivering scalable web, mobile, e-commerce, and cloud solutions.",
    type: "website",
    url: "/",
  },
};

export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={buildHomeJsonLd()} />
      <Hero />
      <SelectedWorkSection />
      <CapabilitiesSection />
      <AboutSection />
       <CTASection />
      <FAQSection />
     
    </>
  );
}
