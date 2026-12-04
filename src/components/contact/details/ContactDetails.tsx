import { CheckCircle2, Clock, Globe, Mail } from "lucide-react";

import { CONTACT_DETAILS, CONTACT_EXPECTATIONS } from "@/constants/contact";

const DETAIL_ICONS: Record<string, typeof Mail> = {
  email: Mail,
  location: Globe,
  availability: Clock,
};

export default function ContactDetails() {
  return (
    <section
      aria-labelledby="contact-details-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
            Direct Channels &amp; Process
          </p>

          <h2
            id="contact-details-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
          >
            Prefer reaching out directly?
          </h2>

          <p className="mt-4 text-base leading-7 text-navy-700 sm:text-lg">
            Every inquiry goes straight to our engineering leadership—never an
            automated sales queue.
          </p>
        </div>

        <dl className="mt-11 grid gap-6 md:grid-cols-3">
          {CONTACT_DETAILS.map((detail) => {
            const Icon = DETAIL_ICONS[detail.id] ?? Mail;

            return (
              <div
                key={detail.id}
                className="flex flex-col justify-between rounded-2xl border border-navy-200 bg-slate-50/75 p-7 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-brand-500/50 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex size-11 items-center justify-center rounded-xl border border-emerald-brand-200 bg-emerald-brand-50 text-emerald-brand-700 shadow-xs">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>

                  <dt className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand-700">
                    {detail.label}
                  </dt>

                  <dd className="mt-2 text-lg font-bold leading-7 text-navy-950">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="rounded-md underline decoration-emerald-brand-600/40 underline-offset-4 transition-colors hover:text-emerald-brand-700"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>

                <p className="mt-3 text-sm leading-6 text-navy-600 sm:text-base">
                  {detail.description}
                </p>
              </div>
            );
          })}
        </dl>

        <div className="relative mt-12 overflow-hidden rounded-3xl border border-navy-800 bg-navy-950 p-7 text-white shadow-xl sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.18),transparent_60%)]"
          />

          <div className="relative grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand-400">
                What To Expect
              </p>
              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                How we move from inquiry to build
              </h3>
              <p className="mt-3 text-base leading-7 text-navy-200">
                After reviewing your brief and attached documents, we respond
                with technical questions, architecture options, and a clear
                timeline estimate.
              </p>
            </div>

            <ul className="grid gap-3.5 sm:grid-cols-2">
              {CONTACT_EXPECTATIONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/5 p-4 text-sm font-medium leading-6 text-navy-100 sm:text-base"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-emerald-brand-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
