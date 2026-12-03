import type { CoreStrengthsContent, EngagementModel } from "@/types/about";

export const ABOUT_CORE_STRENGTHS: CoreStrengthsContent = {
  eyebrow: "Studio Culture & Standards",
  title: "Why ambitious teams partner with Sattar Web Studio",
  description:
    "Our agency exists to give founders and engineering leaders senior-caliber product execution without enterprise overhead or fragile codebases.",

  items: [
    {
      id: "senior-execution",
      title: "Senior-Led Execution, Zero Middlemen",
      description:
        "You work directly with the engineers architecting and shipping your product—never routed through layers of non-technical account managers.",
      clientBenefit:
        "Decisions happen in hours instead of weeks, keeping technical context sharp and scope aligned.",
      icon: "delivery",
      points: [
        "Direct Slack & GitHub collaboration",
        "Same architects from scoping to launch",
        "Proactive technical trade-off guidance",
      ],
      order: 1,
    },
    {
      id: "clean-architecture",
      title: "Modular, Handoff-Ready Codebases",
      description:
        "Every repository is structured with clear domain boundaries, strict TypeScript contracts, and documented conventions.",
      clientBenefit:
        "Reduces long-term maintenance costs and empowers your internal team to take over smoothly whenever ready.",
      icon: "architecture",
      points: [
        "Domain-driven folder boundaries",
        "Strict TypeScript & linting rules",
        "Comprehensive setup & ADRs",
      ],
      order: 2,
    },
    {
      id: "commerce-saas",
      title: "Custom SaaS & Commerce Versatility",
      description:
        "From bespoke Next.js applications and backend APIs to conversion-focused Shopify stores and headless WordPress builds.",
      clientBenefit:
        "One cohesive studio partner across your marketing flagship, commerce revenue engine, and core web app.",
      icon: "full-stack",
      points: [
        "Full-stack React, Next.js & Node.js",
        "Custom Shopify themes & storefronts",
        "Scalable WordPress & headless CMS",
      ],
      order: 3,
    },
    {
      id: "scale-resilience",
      title: "Built for Uptime & Scale",
      description:
        "Relational schema indexing, Redis caching layers, resilient webhooks, and automated deployment pipelines baked in from sprint one.",
      clientBenefit:
        "Keeps page loads sub-second and prevents costly rewrites as your user base and order volume grow.",
      icon: "system-design",
      points: [
        "Indexed PostgreSQL & Redis caching",
        "Zero-downtime CI/CD releases",
        "Production monitoring & alerts",
      ],
      order: 4,
    },
  ],
};

export const STUDIO_ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "fixed-scope",
    badge: "Milestone Driven",
    title: "Fixed-Scope Product Build",
    description:
      "Ideal when launching a new web application, custom Shopify storefront, WordPress flagship, or platform MVP on a defined budget and timeline.",
    bestFor: "MVP launches, platform rebuilds & commerce migrations",
    highlights: [
      "Upfront technical blueprint & fixed quote",
      "Defined milestone sign-offs",
      "Full IP handover on completion",
    ],
  },
  {
    id: "dedicated-pod",
    badge: "Most Popular",
    title: "Dedicated Studio Engineering Pod",
    description:
      "Embedded full-cycle engineering velocity alongside your product leadership—shipping continuous weekly releases without multi-month recruiting cycles.",
    bestFor: "Funded startups & scaling SaaS teams",
    highlights: [
      "Weekly sprint planning & staging demos",
      "Frontend, backend & cloud architecture included",
      "Flexible priority pivots month-to-month",
    ],
    featured: true,
  },
  {
    id: "growth-retainer",
    badge: "Ongoing Advisory",
    title: "Evolution & Performance Retainer",
    description:
      "Reliable post-launch engineering coverage for performance tuning, feature iterations, third-party integrations, and infrastructure governance.",
    bestFor: "Live products needing senior stewardship",
    highlights: [
      "Guaranteed monthly engineering hours",
      "Core Web Vitals & dependency maintenance",
      "Priority architectural troubleshooting",
    ],
  },
];
