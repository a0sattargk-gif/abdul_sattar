import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionHeading from "@/components/shared/SectionHeading";

import { HOME_FAQS } from "@/constants/home/faq";

export default function FAQSection() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      className="relative border-b border-navy-200 bg-navy-50/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="home-faq-heading"
          eyebrow="FAQ"
          title="Questions about working with our agency"
          description="Quick answers about our engineering services, technology stack, engagement models, and delivery process."
          align="center"
        />

        <div className="mx-auto mt-10 max-w-3xl">
          <Accordion type="single" collapsible className="w-full space-y-3.5">
            {HOME_FAQS.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-2xl border border-navy-200 bg-white px-6 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.08)] transition-all duration-300 hover:border-emerald-brand-500/50 data-[state=open]:border-emerald-brand-600/50 data-[state=open]:shadow-[0_14px_30px_-10px_rgba(5,150,105,0.16)]"
              >
                <AccordionTrigger className="text-base font-bold text-navy-950 hover:text-emerald-brand-700 py-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-navy-700 text-sm leading-relaxed pb-5 pt-1">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

