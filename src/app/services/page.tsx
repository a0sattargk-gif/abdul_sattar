import type { Metadata } from "next";

 

import JsonLdScript from "@/components/shared/JsonLdScript";
import { buildServicesListingJsonLd } from "@/lib/seo/jsonLd";
import { createClient } from "@/prismicio";
import ServicesHero from "@/services/listing/ServicesHero";
 
import RelatedCapabilities from "@/services/listing/RelatedCapabilities";
import ServicesCTA from "@/services/listing/ServicesCTA";
import ServicesGrid from "@/services/listing/ServicesGrid";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack software development services for web platforms, backend APIs, mobile apps, e-commerce storefronts, and cloud architecture.",
  alternates: {
    canonical: "/services",
  },
};

export const revalidate = 60;

export default async function ServicesPage() {
  const client = createClient();

  const services = await client.getAllByType("service", {
    fetchOptions: { next: { tags: ["prismic", "services"] } },
    orderings: [
      {
        field: "my.service.display_order",
        direction: "asc",
      },
    ],
  });

  return (
    <>
      <JsonLdScript data={buildServicesListingJsonLd(services)} />
      <ServicesHero />
      <ServicesGrid services={services} />
      <RelatedCapabilities />
      <ServicesCTA />
    </>
  );
}
