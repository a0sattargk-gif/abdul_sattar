import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import { HOME_CTA } from "@/constants/home/cta";

export default function CTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative border-b border-navy-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-navy-800 bg-navy-950 px-6 py-12 text-center shadow-[0_30px_70px_-15px_rgba(15,23,42,0.35)] sm:rounded-[40px] sm:px-12 sm:py-16 lg:px-16">
          <div className="relative mx-auto flex max-w-3xl flex-col items-center">
            <h2
              id="cta-heading"
              className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {HOME_CTA.title}
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-200 sm:text-lg sm:leading-8">
              {HOME_CTA.description}
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                variant="emerald"
                className="group h-13 px-8 text-base font-bold shadow-accent hover:-translate-y-0.5"
              >
                <Link
                  href={HOME_CTA.primaryAction.href}
                  aria-label={HOME_CTA.primaryAction.ariaLabel}
                >
                  {HOME_CTA.primaryAction.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
