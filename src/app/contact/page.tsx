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

      {/* Dedicated standalone section for the contact form */}
      <section
        aria-labelledby="contact-form-heading"
        className="relative overflow-hidden border-b border-navy-200 bg-gradient-to-b from-navy-50 via-slate-50 to-white py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
              Project Inquiry Form
            </p>
            <h2
              id="contact-form-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
            >
              Tell us about your project
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-base leading-7 text-navy-700 sm:text-lg">
              Fill in your contact details, project type, and a brief
              description—plus an optional document if you have one ready.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Separate section for direct contact channels and expectations */}
      <ContactDetails />
    </>
  );
}
