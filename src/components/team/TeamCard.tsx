import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import TeamAvatar from "@/components/team/TeamAvatar";
import type { TeamMember } from "@/types/team";

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  const previewSkills = member.coreSkills.slice(0, 4);

  return (
    <article className="group h-full">
      <Link
        href={`/team/${member.slug}`}
        aria-label={`View ${member.name}'s profile — ${member.role}`}
        className="block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600 focus-visible:ring-offset-4"
      >
        <Card3D
          maxTilt={5}
          scale={1.015}
          depth={12}
          glareOpacity={0.14}
          className="h-full"
        >
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_14px_38px_-12px_rgba(15,23,42,0.09)] transition-all duration-300 group-hover:border-navy-950 group-hover:shadow-[0_24px_55px_-14px_rgba(15,23,42,0.16)]">
            {/* Portrait / Studio Avatar Stage */}
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-navy-200 bg-navy-950">
              <TeamAvatar member={member} size="card" />

              <span
                className={[
                  "absolute left-4 top-4 z-10 inline-flex items-center rounded-lg px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-sm",
                  member.isLeadership
                    ? "bg-emerald-brand-600 text-white"
                    : "border border-navy-800 bg-navy-900 text-white",
                ].join(" ")}
              >
                {member.badge}
              </span>

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-emerald-brand-600 transition-[width] duration-500 ease-out group-hover:w-full"
              />
            </div>

            {/* Member Details */}
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand-700">
                {member.role}
              </p>

              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 transition-colors duration-200 group-hover:text-emerald-brand-700">
                {member.name}
              </h3>

              <p className="mt-3 line-clamp-3 text-sm leading-6 text-navy-700">
                {member.shortBio}
              </p>

              {/* Top Core Skills */}
              <ul
                className="mt-5 flex flex-wrap gap-1.5"
                aria-label={`${member.name} core skills`}
              >
                {previewSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-navy-200 bg-navy-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-navy-800"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-navy-200 pt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-navy-950 px-4 py-2 text-xs font-bold text-white transition-all duration-200 group-hover:bg-emerald-brand-600">
                    <span>View Profile</span>
                    <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  <span className="font-mono text-[11px] font-bold text-navy-600">
                    {member.initials}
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
