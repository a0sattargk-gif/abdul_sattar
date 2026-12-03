import type { Metadata } from "next";

import ContactDetails from "@/components/contact/details/ContactDetails";
import ContactForm from "@/components/contact/form/ContactForm";
import ContactHero from "@/components/contact/hero/ContactHero";
import JsonLdScript from "@/components/shared/JsonLdScript";
import { buildContactJsonLd } from "@/lib/seo/jsonLd";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Sattar Web Studio about your web platform, mobile app, SaaS product, API, or software architecture project.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLdScript data={buildContactJsonLd()} />
      <ContactHero />

      <section
        aria-label="Contact form and project information"
        className="relative bg-navy-50/70 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:px-8">
          <ContactDetails />

          <ContactForm />
        </div>
      </section>
    </>
  );
}
