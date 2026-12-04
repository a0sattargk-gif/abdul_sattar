"use client";

import Image from "next/image";
import {
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "framer-motion";
import HeroOrb from "./HeroOrb";
import Card3D from "@/components/3d/Card3D";

export default function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center py-6 sm:py-8 lg:ml-auto">
        {/* Outer Studio Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-72 animate-pulse rounded-full bg-emerald-500/12 blur-[100px] sm:size-96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-60 rounded-full bg-cyan-500/10 blur-[90px] sm:size-80"
        />

        {/* Circular Animation Frame & Orbitals */}
        <div className="relative z-10 flex size-64 items-center justify-center sm:size-80 md:size-96 lg:size-[400px]">
          {/* Animated Orbital Ring 1: Outer Dashed Clockwise */}
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full border border-dashed border-emerald-brand-600/35 sm:-inset-8"
            animate={reduceMotion ? undefined : { rotate: [0, 360] }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-emerald-brand-600 shadow-[0_0_12px_rgba(5,150,105,0.65)]" />
          </m.div>

          {/* Animated Orbital Ring 2: Concentric Navy/Cyan Ring with Reverse Rotation */}
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-full border border-navy-300/80 sm:-inset-4"
            animate={reduceMotion ? undefined : { rotate: [360, 0] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <span className="absolute -bottom-1.5 right-1/4 size-2.5 rounded-full bg-cyan-600 shadow-[0_0_10px_rgba(8,145,178,0.6)]" />
          </m.div>

          {/* Animated Radar Pulse Wave */}
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full border border-emerald-brand-600/30"
            animate={
              reduceMotion
                ? undefined
                : {
                    scale: [1, 1.07, 1],
                    opacity: [0.35, 0.7, 0.35],
                  }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* CIRCULAR 3D DEEP-NAVY AGENCY CORE ON PURE WHITE CANVAS (30% NAVY + 10% EMERALD) */}
          <Card3D
            maxTilt={12}
            scale={1.03}
            depth={24}
            className="size-full rounded-full"
          >
            <div className="relative size-full rounded-full border-[5px] border-white bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 p-1.5 shadow-[0_28px_70px_-14px_rgba(15,23,42,0.35),0_0_40px_-10px_rgba(5,150,105,0.2)] ring-1 ring-navy-900/15 sm:border-[6px] sm:p-2">
              <div className="relative flex aspect-square size-full items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.16)_0%,rgba(6,182,212,0.08)_44%,#020617_82%)]">
                {/* Subtle Rotating Cyber Grid Texture */}
                <m.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full opacity-35 cyber-grid [mask-image:radial-gradient(circle,black_35%,transparent_75%)]"
                  animate={reduceMotion ? undefined : { rotate: [0, 360] }}
                  transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Centered Three.js 3D Sculpture */}
                <HeroOrb />

                {/* Floating Studio Mark Core Medallion */}
                <m.div
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          y: [-3, 3, -3],
                        }
                  }
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-20 flex items-center justify-center rounded-2xl border border-emerald-brand-400/40 bg-navy-950/85 px-5 py-3 shadow-[0_0_35px_rgba(16,185,129,0.28)] backdrop-blur-md ring-1 ring-white/15"
                >
                  <Image
                    src="/images/sattar-logo-dark.webp"
                    alt="Sattar Web Studio mark"
                    width={1484}
                    height={308}
                    priority
                    className="h-auto w-[180px] max-w-full drop-shadow-[0_0_12px_rgba(52,211,153,0.45)] sm:w-[220px]"
                  />
                </m.div>

                {/* Inner Lens Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 rounded-full bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(2,6,23,0.72)_100%)] ring-1 ring-inset ring-white/15"
                />
              </div>
            </div>
          </Card3D>
        </div>
      </div>
    </LazyMotion>
  );
}
