import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServicesCTA() {
  return (
    <section className="relative bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-navy-800 bg-navy-950 p-7 shadow-[0_30px_70px_-15px_rgba(15,23,42,0.35)] sm:rounded-[32px] sm:p-10 lg:p-12">
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-400">
                Start a Project
              </p>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Have a software project in mind?
              </h2>

              <p className="mt-3 text-base leading-relaxed text-navy-200">
                Share your requirements and our engineers will recommend the
                cleanest technical approach.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-brand-600 px-6 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700"
              >
                <span>Discuss Your Project</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/projects"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-navy-700 bg-navy-900 px-6 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-navy-800"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
