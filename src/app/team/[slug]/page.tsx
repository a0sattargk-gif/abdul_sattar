import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

import JsonLdScript from "@/components/shared/JsonLdScript";
import TeamAvatar from "@/components/team/TeamAvatar";
import TeamCard from "@/components/team/TeamCard";
import {
  TEAM_MEMBERS,
  getOtherTeamMembers,
  getTeamMemberBySlug,
} from "@/constants/team";
import { buildTeamMemberJsonLd } from "@/lib/seo/jsonLd";

interface TeamMemberPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAM_MEMBERS.map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({
  params,
}: TeamMemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    return {
      title: "Team Member Not Found | Sattar Web Studio",
    };
  }

  return {
    title: `${member.name} (${member.badge})`,
    description: member.shortBio,
    alternates: {
      canonical: `/team/${member.slug}`,
    },
    openGraph: {
      title: `${member.name} (${member.badge}) | Sattar Web Studio`,
      description: member.shortBio,
      type: "profile",
      url: `/team/${member.slug}`,
      images: [
        {
          url: member.avatarImage || "/images/Sattar%20WebStudio%20Tech%20Logo.webp",
          width: 720,
          height: 900,
          alt: `${member.name}, ${member.role} at Sattar Web Studio`,
        },
      ],
    },
  };
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    notFound();
  }

  const otherMembers = getOtherTeamMembers(member.slug);

  return (
    <>
      <JsonLdScript data={buildTeamMemberJsonLd(member)} />
      {/* Profile Hero Band (30% Deep Navy Contrast Anchor) */}
      <section
        aria-labelledby="team-member-heading"
        className="relative overflow-hidden border-b border-navy-800 bg-navy-950 py-12 sm:py-16 lg:py-20 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:44px_44px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumbs"
            className="mb-10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-navy-300"
          >
            <div className="flex items-center gap-2">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span aria-hidden="true" className="text-navy-500">
                /
              </span>
              <Link href="/team" className="transition hover:text-white">
                Team
              </Link>
              <span aria-hidden="true" className="text-navy-500">
                /
              </span>
              <span className="font-semibold text-white">{member.name}</span>
            </div>

            <Link
              href="/team"
              className="inline-flex items-center gap-1.5 font-semibold text-navy-200 transition hover:text-white"
            >
              <ArrowLeft className="size-4" />
              All Team Members
            </Link>
          </nav>

          {/* 12-Col Hero Grid */}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Avatar / Portrait Frame */}
            <div className="flex justify-center lg:col-span-4">
              <div className="group flex size-56 items-center justify-center rounded-3xl border border-navy-800 bg-navy-900/80 p-5 shadow-[0_24px_60px_-14px_rgba(2,6,23,0.7)] sm:size-64">
                <div className="relative size-full overflow-hidden rounded-full ring-2 ring-emerald-brand-500/40 shadow-xl">
                  <TeamAvatar member={member} size="detail" priority />
                </div>
              </div>
            </div>

            {/* Member Summary */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-lg bg-emerald-brand-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  {member.badge}
                </span>
                <span className="inline-flex items-center rounded-lg border border-navy-700 bg-navy-900 px-3.5 py-1 text-xs font-semibold text-navy-200">
                  {member.department}
                </span>
              </div>

              <h1
                id="team-member-heading"
                className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                {member.name}
              </h1>

              <p className="mt-2 text-lg font-bold text-emerald-brand-500 sm:text-xl">
                {member.role}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-7 text-navy-200 sm:text-lg">
                {member.headline}
              </p>

              {/* Structured Profile Specs */}
              <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-navy-800 bg-navy-900/90 p-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-300">
                    Experience Level
                  </dt>
                  <dd className="mt-1.5 text-sm font-bold text-white">
                    {member.experience}
                  </dd>
                </div>

                <div className="rounded-2xl border border-navy-800 bg-navy-900/90 p-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-300">
                    Primary Focus
                  </dt>
                  <dd className="mt-1.5 text-sm font-bold text-white">
                    {member.focusArea}
                  </dd>
                </div>

                <div className="rounded-2xl border border-navy-800 bg-navy-900/90 p-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-300">
                    Engagement Role
                  </dt>
                  <dd className="mt-1.5 text-sm font-bold text-white">
                    {member.availability}
                  </dd>
                </div>
              </dl>

              {/* Primary CTA & Optional Social Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-brand-600 px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700"
                >
                  <span>Work With {member.name.split(" ")[0]}</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                {member.socials?.map((social) => {
                  const isExternal = social.href.startsWith("http");
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-navy-700 bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:border-white/30 hover:bg-navy-800"
                    >
                      <span>{social.label}</span>
                      {isExternal && <ExternalLink className="size-3.5" />}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Profile Content (60% White Canvas) */}
      <section className="border-b border-navy-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Full Bio & Key Responsibilities */}
            <div className="space-y-10 lg:col-span-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                  Role Overview
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
                  About {member.name}
                </h2>

                <div className="mt-5 space-y-4 text-base leading-7 text-navy-700">
                  {member.fullBio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-navy-200 bg-navy-50 p-6 sm:p-8">
                <h3 className="text-lg font-extrabold tracking-tight text-navy-950">
                  Core Responsibilities at Sattar Web Studio
                </h3>

                <ul className="mt-5 space-y-3.5">
                  {member.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium leading-6 text-navy-800 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-navy-950 text-xs font-bold text-white"
                      >
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Technical Stack & Deliverables */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-navy-200 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                  Technical Stack
                </p>
                <h3 className="mt-2 text-xl font-extrabold tracking-tight text-navy-950">
                  Skills &amp; Technologies
                </h3>

                <div className="mt-6 space-y-6">
                  {member.skillGroups.map((group) => (
                    <div
                      key={group.category}
                      className="border-t border-navy-100 pt-5 first:border-t-0 first:pt-0"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-navy-600">
                        {group.category}
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-lg border border-emerald-brand-200 bg-emerald-brand-50 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-brand-800"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-navy-200 bg-navy-950 p-6 text-white shadow-sm sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy-300">
                  Execution Output
                </p>
                <h3 className="mt-2 text-xl font-extrabold tracking-tight text-white">
                  Key Deliverables
                </h3>

                <ul className="mt-5 space-y-3">
                  {member.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-center gap-3 text-sm font-semibold text-navy-100"
                    >
                      <span
                        aria-hidden="true"
                        className="font-bold text-emerald-brand-500"
                      >
                        ✓
                      </span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Studio Members */}
      <section
        aria-labelledby="other-members-heading"
        className="bg-navy-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand-700">
                Sattar Web Studio
              </p>
              <h2
                id="other-members-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl"
              >
                Meet the rest of the team
              </h2>
            </div>

            <Link
              href="/team"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-950 transition hover:text-emerald-brand-700"
            >
              <span>View Full Team</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {otherMembers.map((otherMember) => (
              <TeamCard key={otherMember.slug} member={otherMember} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
