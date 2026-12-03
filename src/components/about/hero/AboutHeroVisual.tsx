import Image from "next/image";
import Card3D from "@/components/3d/Card3D";
import type { StudioPillar } from "@/types/about";

interface AboutHeroVisualProps {
  pillars: StudioPillar[];
  statusBadge: string;
}

export default function AboutHeroVisual({
  pillars,
  statusBadge,
}: AboutHeroVisualProps) {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <Card3D className="overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_24px_60px_-14px_rgba(15,23,42,0.14)]">
        {/* Deep Navy Studio Operating Header (30% Contrast Anchor) */}
        <div className="border-b border-navy-800 bg-navy-950 px-6 py-5 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 items-center justify-center rounded-lg border border-navy-800 bg-navy-900 px-2.5">
                <Image
                  src="/images/logo-mark.png"
                  alt="Sattar Web Studio mark"
                  width={56}
                  height={20}
                  className="h-5 w-auto object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-extrabold tracking-tight text-white">
                  Sattar Web Studio
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy-300">
                  Engineering Operating Model
                </p>
              </div>
            </div>

            <span className="rounded-lg bg-emerald-brand-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {statusBadge}
            </span>
          </div>
        </div>

        {/* 60% Crisp White Studio Pillars Matrix */}
        <div className="divide-y divide-navy-100 p-6 sm:p-7">
          {pillars.map((pillar) => (
            <div
              key={pillar.code}
              className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0"
            >
              <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-navy-950 font-mono text-xs font-bold text-white transition-colors duration-200 group-hover:bg-emerald-brand-600">
                {pillar.code}
              </span>

              <div className="min-w-0">
                <h2 className="text-sm font-extrabold tracking-tight text-navy-950 sm:text-base">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-navy-700 sm:text-sm">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Structural Band */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy-200 bg-navy-50 px-6 py-3.5 text-xs font-semibold text-navy-800">
          <span>Full-Cycle Web, SaaS &amp; Commerce</span>
          <span className="font-mono font-bold text-emerald-brand-700">
            Senior-Led Delivery
          </span>
        </div>
      </Card3D>
    </div>
  );
}
