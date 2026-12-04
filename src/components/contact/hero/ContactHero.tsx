import { Clock, ShieldCheck, Sparkles } from "lucide-react";

const HERO_HIGHLIGHTS = [
  {
    icon: Clock,
    label: "Reply within 1 business day",
  },
  {
    icon: ShieldCheck,
    label: "NDA-ready & confidential",
  },
  {
    icon: Sparkles,
    label: "Senior architect review",
  },
];

export default function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative overflow-hidden border-b border-navy-800 bg-navy-950 py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px]"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-brand-400/35 bg-emerald-brand-950/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand-300">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-emerald-brand-400"
          />
          Get In Touch
        </div>

        <h1
          id="contact-hero-heading"
          className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Let&apos;s plan your{" "}
          <span className="bg-gradient-to-r from-emerald-brand-300 via-emerald-brand-400 to-teal-300 bg-clip-text text-transparent">
            next software build
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-navy-200 sm:text-xl">
          Tell us about your project and optionally attach a brief or technical
          document. Our engineering lead will review it and reply with clear
          next steps.
        </p>

        <ul className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          {HERO_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-navy-100 backdrop-blur-sm"
              >
                <Icon
                  aria-hidden="true"
                  className="size-4 text-emerald-brand-400"
                />
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
