import Image from "next/image";
import Card3D from "@/components/3d/Card3D";
import type { StudioPillar } from "@/types/about";

interface AboutHeroVisualProps {
  pillars: StudioPillar[];
}

export default function AboutHeroVisual({
  pillars,
}: AboutHeroVisualProps) {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <Card3D
        maxTilt={5}
        scale={1.01}
        glareOpacity={0.08}
        className="overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-[0_24px_60px_-14px_rgba(15,23,42,0.12)]"
      >
        {/* Deep Navy Studio Operating Header */}
        <div className="border-b border-navy-800 bg-navy-950 px-5 py-4 text-white sm:px-6">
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
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-navy-300">
                  Operating Model
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2x2 Studio Pillars Grid */}
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5">
          {pillars.map((pillar) => (
            <div
              key={pillar.code}
              className="group rounded-2xl border border-navy-200/80 bg-navy-50/60 p-4 transition-colors duration-200 hover:border-emerald-brand-500/40 hover:bg-white"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-lg bg-navy-950 font-mono text-[11px] font-bold text-white transition-colors duration-200 group-hover:bg-emerald-brand-600">
                  {pillar.code}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-navy-200/80 transition-colors duration-200 group-hover:bg-emerald-brand-200"
                />
              </div>

              <h2 className="mt-3 text-sm font-extrabold tracking-tight text-navy-950">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-navy-600">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Structural Band */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy-200 bg-navy-50/90 px-5 py-3 text-xs font-semibold text-navy-800 sm:px-6">
          <span>Web, SaaS &amp; Commerce</span>
          <span className="font-mono font-bold text-emerald-brand-700">
            Senior-Led Delivery
          </span>
        </div>
      </Card3D>
    </div>
  );
}
