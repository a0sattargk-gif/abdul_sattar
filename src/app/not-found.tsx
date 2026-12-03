import type { Metadata } from "next";
import Link from "next/link";
import {
  Home,
  Briefcase,
  Layers,
  BookOpen,
  User,
  Send,
  Compass,
} from "lucide-react";

import Card3D from "@/components/3d/Card3D";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Sattar Web Studio",
  description:
    "The page you are looking for could not be found. Explore projects, engineering services, or return to the homepage.",
  robots: {
    index: false,
    follow: false,
  },
};

const QUICK_LINKS = [
  {
    name: "Projects",
    href: "/projects",
    description: "Production case studies",
    icon: Briefcase,
  },
  {
    name: "Services",
    href: "/services",
    description: "Full-stack capabilities",
    icon: Layers,
  },
  {
    name: "Engineering Blog",
    href: "/blog",
    description: "Technical articles & notes",
    icon: BookOpen,
  },
  {
    name: "About Us",
    href: "/about",
    description: "Agency stack & methodology",
    icon: User,
  },
];

export default function NotFound() {
  return (
    <div className="relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center overflow-hidden bg-white px-4 py-16 sm:px-6 lg:px-8">
      {/* Architectural Grid Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cyber-grid opacity-60"
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl">
        {/* Interactive 3D Status Card */}
        <Card3D
          maxTilt={8}
          scale={1.01}
          glareOpacity={0.18}
          className="rounded-3xl border border-navy-200 bg-white p-8 shadow-[0_24px_60px_-14px_rgba(15,23,42,0.12)] sm:p-12 md:p-14"
        >
          <div className="text-center">
            {/* Status Pill */}
            <div className="inline-flex items-center rounded-full border border-navy-200 bg-navy-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-navy-950">
              <span>HTTP 404 • ROUTE_NOT_FOUND</span>
            </div>

            {/* 3D 404 Visual */}
            <div className="my-6">
              <h1 className="font-mono text-7xl font-black tracking-tight sm:text-8xl md:text-9xl select-none">
                <span className="text-emerald-brand-600">
                  404
                </span>
              </h1>
              <p className="mt-2 text-xl font-extrabold tracking-tight text-navy-950 sm:text-2xl lg:text-3xl">
                Page Not Found
              </p>
            </div>

            {/* Explanation & High-contrast Text */}
            <p className="mx-auto max-w-lg text-base leading-relaxed text-navy-700 sm:text-lg">
              The page or resource you are looking for does not exist, has been
              relocated, or the URL might be mistyped.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              <Button
                asChild
                size="lg"
                variant="default"
                className="group h-12 px-7 text-sm font-extrabold hover:-translate-y-0.5"
              >
                <Link href="/" aria-label="Return to homepage">
                  <Home className="size-4 transition-transform group-hover:scale-110" />
                  <span>Return to Home</span>
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-7 text-sm font-bold hover:-translate-y-0.5"
              >
                <Link href="/projects" aria-label="Explore projects">
                  <Briefcase className="size-4" />
                  <span>Explore Projects</span>
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-6 text-sm font-bold hover:-translate-y-0.5"
              >
                <Link href="/contact" aria-label="Contact Sattar Web Studio">
                  <Send className="size-4" />
                  <span>Contact Us</span>
                </Link>
              </Button>
            </div>
          </div>
        </Card3D>

        {/* Suggested Destinations Grid */}
        <section
          aria-labelledby="popular-destinations-heading"
          className="mt-8 rounded-2xl border border-navy-200 bg-navy-50/80 p-6 sm:p-7"
        >
          <div className="mb-4 flex items-center gap-2">
            <Compass className="size-4 text-emerald-brand-700" />
            <h2
              id="popular-destinations-heading"
              className="text-xs font-bold uppercase tracking-[0.16em] text-navy-700"
            >
              Popular Destinations
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex items-center justify-between rounded-xl border border-navy-200 bg-white p-3.5 shadow-xs transition-all duration-200 hover:border-emerald-brand-500/50 hover:bg-emerald-brand-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 place-items-center rounded-lg border border-emerald-brand-200 bg-emerald-brand-50 text-emerald-brand-700 transition-colors group-hover:bg-emerald-brand-600 group-hover:text-white">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-navy-950 transition-colors group-hover:text-emerald-brand-700">
                        {item.name}
                      </div>
                      <div className="text-xs text-navy-600">
                        {item.description}
                      </div>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-xs font-bold text-navy-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-emerald-brand-700"
                  >
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

