import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import TeamAvatar from "@/components/team/TeamAvatar";
import TeamCard from "@/components/team/TeamCard";
import { TEAM_MEMBERS } from "@/constants/team";

export const metadata: Metadata = {
  title: "Our Team | Sattar Web Studio",
  description:
    "Meet the leadership and senior software engineering team at Sattar Web Studio: CEO Abdul Sattar alongside dedicated MERN Stack, Shopify & Next.js, and .NET engineers.",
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
        url: "/images/logo.png",
        width: 512,
        height: 512,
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
      {/* Hero Section */}
      <section
        aria-labelledby="team-page-heading"
        className="relative overflow-hidden border-b border-navy-200 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 cyber-grid opacity-60"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center rounded-full border border-navy-200 bg-navy-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
            Studio Leadership &amp; Engineers
          </div>

          <h1
            id="team-page-heading"
            className="mt-6 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl"
          >
            Senior engineers behind{" "}
            <span className="text-emerald-brand-600">Sattar Web Studio</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-navy-700 sm:text-lg">
            No sales layers or outsourced handoffs. Every project is led by our
            founder and shipped directly by specialists across full-stack MERN,
            Shopify, Next.js, and .NET engineering.
          </p>
        </div>
      </section>

      {/* Featured Leadership: CEO Spotlight */}
      <section
        aria-labelledby="leadership-heading"
        className="border-b border-navy-200 bg-navy-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-navy-200 pb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                Executive Leadership
              </p>
              <h2
                id="leadership-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl"
              >
                Founder &amp; CEO
              </h2>
            </div>

            <span className="font-mono text-xs font-bold uppercase tracking-wider text-navy-600">
              Architectural Oversight
            </span>
          </div>

          <article className="group">
            <Link
              href={`/team/${ceo.slug}`}
              aria-label={`View ${ceo.name}'s profile — ${ceo.role}`}
              className="block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 focus-visible:ring-offset-4"
            >
              <Card3D maxTilt={3} scale={1.008} depth={12}>
                <div className="overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_20px_50px_-14px_rgba(15,23,42,0.12)] transition-all duration-300 group-hover:border-navy-950">
                  <div className="grid items-stretch lg:grid-cols-12">
                    {/* Portrait Stage */}
                    <div className="relative min-h-[320px] overflow-hidden border-b border-navy-200 bg-navy-950 lg:col-span-5 lg:min-h-[400px] lg:border-b-0 lg:border-r">
                      <TeamAvatar member={ceo} size="detail" priority />

                      <span className="absolute left-5 top-5 z-10 inline-flex items-center rounded-lg bg-emerald-brand-600 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                        {ceo.badge}
                      </span>
                    </div>

                    {/* CEO Overview */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand-700">
                          {ceo.role}
                        </p>

                        <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700 sm:text-4xl">
                          {ceo.name}
                        </h3>

                        <p className="mt-4 text-base leading-7 text-navy-700">
                          {ceo.shortBio}
                        </p>

                        <div className="mt-6">
                          <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy-600">
                            Core Engineering &amp; Architecture Stack
                          </p>
                          <ul
                            className="mt-3 flex flex-wrap gap-2"
                            aria-label={`${ceo.name} core skills`}
                          >
                            {ceo.coreSkills.slice(0, 10).map((skill) => (
                              <li
                                key={skill}
                                className="rounded-lg border border-navy-200 bg-navy-50 px-3 py-1 font-mono text-xs font-semibold text-navy-900"
                              >
                                {skill}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy-200 pt-5">
                        <span className="inline-flex items-center gap-2 rounded-xl bg-navy-950 px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 group-hover:bg-emerald-brand-600">
                          <span>View Executive Profile</span>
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
        className="border-b border-navy-200 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
              Engineering Pod
            </p>
            <h2
              id="specialists-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl lg:text-4xl"
            >
              Dedicated full-stack &amp; platform specialists
            </h2>
            <p className="mt-3 text-base leading-7 text-navy-700">
              Select any team member below to view their full technical skill
              matrix, deliverables, and role within Sattar Web Studio.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {specialists.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-navy-800 bg-navy-950 px-6 py-12 shadow-[0_30px_70px_-15px_rgba(15,23,42,0.35)] sm:px-12 sm:py-14">
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy-300">
                  Work With Our Team
                </p>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Ready to pair our engineering pod with your product roadmap?
                </h2>
                <p className="mt-3 text-base leading-7 text-navy-200">
                  Start a direct technical conversation with Abdul Sattar and
                  the engineering team to scope architecture, timeline, and sprint
                  execution.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3.5">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-brand-600 px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-navy-700 bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-navy-800"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
