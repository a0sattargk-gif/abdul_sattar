import Image from "next/image";
import type { TeamMember } from "@/types/team";

interface TeamAvatarProps {
  member: Pick<TeamMember, "name" | "initials" | "role" | "badge" | "avatarImage" | "isLeadership">;
  size?: "card" | "detail";
  priority?: boolean;
}

/**
 * Renders a member portrait when available or a geometric Studio Avatar emblem.
 */
export default function TeamAvatar({
  member,
  size = "card",
  priority = false,
}: TeamAvatarProps) {
  if (member.avatarImage) {
    return (
      <div className="relative size-full overflow-hidden bg-navy-950">
        <Image
          src={member.avatarImage}
          alt={`${member.name}, ${member.role} at Sattar Web Studio`}
          fill
          priority={priority}
          sizes={size === "detail" ? "(max-width: 1024px) 100vw, 420px" : "(max-width: 768px) 100vw, 420px"}
          className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative flex size-full flex-col items-center justify-center overflow-hidden bg-navy-950 p-6 text-center">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      {/* Crisp Avatar Ring & Initials */}
      <div className="relative flex size-24 items-center justify-center rounded-2xl border-2 border-emerald-brand-600 bg-navy-900 shadow-[0_14px_34px_-10px_rgba(5,150,105,0.45)] transition-transform duration-300 group-hover:-translate-y-1 sm:size-28">
        <span className="font-mono text-2xl font-black tracking-tight text-white sm:text-3xl">
          {member.initials}
        </span>
      </div>

      <span className="relative mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-navy-300">
        {member.badge}
      </span>
    </div>
  );
}
