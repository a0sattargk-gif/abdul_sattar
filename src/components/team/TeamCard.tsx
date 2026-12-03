import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import TeamAvatar from "@/components/team/TeamAvatar";
import type { TeamMember } from "@/types/team";

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  const previewSkills = member.coreSkills.slice(0, 3);

  return (
    <article className="group h-full">
      <Link
        href={`/team/${member.slug}`}
        aria-label={`View ${member.name}'s profile — ${member.role}`}
        className="block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 focus-visible:ring-offset-4"
      >
        <Card3D
          maxTilt={4}
          scale={1.012}
          depth={10}
          glareOpacity={0.12}
          className="h-full"
        >
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_14px_38px_-12px_rgba(15,23,42,0.09)] transition-all duration-300 group-hover:border-navy-950 group-hover:shadow-[0_24px_55px_-14px_rgba(15,23,42,0.16)]">
            {/* Portrait Stage */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden border-b border-navy-200 bg-navy-950 px-6 pb-7 pt-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]"
              />

              <span
                className={[
                  "absolute right-4 top-4 z-10 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider",
                  member.isLeadership
                    ? "bg-emerald-brand-600 text-white"
                    : "border border-navy-700 bg-navy-900 text-navy-100",
                ].join(" ")}
              >
                {member.badge}
              </span>

              <div className="relative size-32 overflow-hidden rounded-full ring-2 ring-white/20 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:ring-emerald-brand-500 sm:size-36">
                <TeamAvatar member={member} size="card" />
              </div>

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-emerald-brand-600 transition-[width] duration-500 ease-out group-hover:w-full"
              />
            </div>

            {/* Member Summary */}
            <div className="flex flex-1 flex-col items-center p-6 text-center">
              <h3 className="text-xl font-extrabold tracking-tight text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700 sm:text-2xl">
                {member.name}
              </h3>

              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand-700">
                {member.role}
              </p>

              <p className="mt-3 line-clamp-2 text-sm leading-6 text-navy-700">
                {member.shortBio}
              </p>

              <ul
                className="mt-5 flex flex-wrap justify-center gap-1.5"
                aria-label={`${member.name} core skills`}
              >
                {previewSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-emerald-brand-200 bg-emerald-brand-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-brand-800 transition-colors duration-200 group-hover:border-emerald-brand-300 group-hover:bg-emerald-brand-100/80"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="mt-auto w-full pt-5">
                <div className="flex items-center justify-center border-t border-navy-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700">
                    <span>View Profile</span>
                    <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card3D>
      </Link>
    </article>
  );
}
