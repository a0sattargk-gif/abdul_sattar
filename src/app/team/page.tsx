import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import JsonLdScript from "@/components/shared/JsonLdScript";
import TeamAvatar from "@/components/team/TeamAvatar";
import TeamCard from "@/components/team/TeamCard";
import { TEAM_MEMBERS } from "@/constants/team";
import { buildTeamJsonLd } from "@/lib/seo/jsonLd";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the leadership and engineering team at Sattar Web Studio: CEO Abdul Sattar and specialists in MERN, Shopify, Next.js, and .NET.",
  alternates: {
    canonical: "/team",
  },
  openGraph: {
    title: "Our Team | Sattar Web Studio",
    description:
      "Meet the engineering leaders and specialists building scalable web, e-commerce, and enterprise software at Sattar Web Studio.",
    type: "website",
    url: "/team",
    images: [
      {
        url: "/images/Sattar%20WebStudio%20Tech%20Logo.webp",
        width: 1672,
        height: 941,
        alt: "Sattar Web Studio Engineering Team",
      },
    ],
  },
};

export default function TeamPage() {
  const ceo = TEAM_MEMBERS.find((member) => member.isLeadership) ?? TEAM_MEMBERS[0];
  const specialists = TEAM_MEMBERS.filter((member) => member.slug !== ceo.slug);

  return (
    <>
      <JsonLdScript data={buildTeamJsonLd(TEAM_MEMBERS)} />
      {/* Hero Section */}
      <section
        aria-labelledby="team-page-heading"
        className="relative overflow-hidden border-b border-navy-200 bg-white py-14 sm:py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 cyber-grid opacity-60"
        />

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center rounded-full border border-navy-200 bg-navy-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
            Our Team
          </div>

          <h1
            id="team-page-heading"
            className="mt-5 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl"
          >
            The engineers behind{" "}
            <span className="text-emerald-brand-600">Sattar Web Studio</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-navy-700 sm:text-lg">
            Senior-led engineering across full-stack web, e-commerce, and
            enterprise software.
          </p>
        </div>
      </section>

      {/* Featured Leadership: CEO Spotlight */}
      <section
        aria-labelledby="leadership-heading"
        className="border-b border-navy-200 bg-navy-50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-emerald-brand-600"
            />
            <h2
              id="leadership-heading"
              className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700"
            >
              Leadership
            </h2>
          </div>

          <article className="group">
            <Link
              href={`/team/${ceo.slug}`}
              aria-label={`View ${ceo.name}'s profile — ${ceo.role}`}
              className="block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 focus-visible:ring-offset-4"
            >
              <Card3D maxTilt={2.5} scale={1.006} depth={10}>
                <div className="overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_20px_50px_-14px_rgba(15,23,42,0.12)] transition-all duration-300 group-hover:border-navy-950">
                  <div className="grid items-stretch lg:grid-cols-12">
                    {/* Portrait Stage */}
                    <div className="relative flex flex-col items-center justify-center overflow-hidden border-b border-navy-200 bg-navy-950 p-8 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]"
                      />

                      <span className="absolute left-5 top-5 z-10 inline-flex items-center rounded-full bg-emerald-brand-600 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                        {ceo.badge}
                      </span>

                      <div className="relative mt-4 size-44 overflow-hidden rounded-full ring-2 ring-white/20 shadow-[0_20px_45px_-12px_rgba(0,0,0,0.75)] transition-all duration-300 group-hover:ring-emerald-brand-500 sm:size-48">
                        <TeamAvatar member={ceo} size="detail" priority />
                      </div>
                    </div>

                    {/* CEO Overview */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand-700">
                          {ceo.role}
                        </p>

                        <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700 sm:text-4xl">
                          {ceo.name}
                        </h3>

                        <p className="mt-4 max-w-2xl text-base leading-7 text-navy-700">
                          {ceo.shortBio}
                        </p>

                        <ul
                          className="mt-6 flex flex-wrap gap-2"
                          aria-label={`${ceo.name} core skills`}
                        >
                          {ceo.coreSkills.slice(0, 5).map((skill) => (
                            <li
                              key={skill}
                              className="rounded-lg border border-emerald-brand-200 bg-emerald-brand-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-brand-800 transition-colors duration-200 group-hover:border-emerald-brand-300 group-hover:bg-emerald-brand-100/80"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy-200 pt-5">
                        <span className="inline-flex items-center gap-2 rounded-xl bg-navy-950 px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 group-hover:bg-emerald-brand-600">
                          <span>View Profile</span>
                          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>

                        <span className="font-mono text-xs font-bold text-navy-600">
                          {ceo.focusArea}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card3D>
            </Link>
          </article>
        </div>
      </section>

      {/* Core Engineering Team Grid */}
      <section
        aria-labelledby="specialists-heading"
        className="border-b border-navy-200 bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-emerald-brand-600"
              />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                Engineering Team
              </p>
            </div>
            <h2
              id="specialists-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl"
            >
              Core Specialists
            </h2>
            <p className="mt-2 text-base leading-7 text-navy-700">
              Dedicated engineers shipping production builds across MERN,
              Shopify, Next.js, and .NET.
            </p>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {specialists.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] border border-navy-800 bg-navy-950 px-6 py-12 text-center shadow-[0_30px_70px_-15px_rgba(15,23,42,0.35)] sm:rounded-[40px] sm:px-12 sm:py-16">
            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Ready to work directly with our engineering team?
              </h2>
              <p className="mt-4 text-base leading-7 text-navy-200">
                Discuss your project scope, architecture, and delivery roadmap
                with us.
              </p>

              <div className="mt-8 flex justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-brand-600 px-8 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
