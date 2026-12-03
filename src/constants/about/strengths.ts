import type { CoreStrengthsContent, EngagementModel } from "@/types/about";

export const ABOUT_CORE_STRENGTHS: CoreStrengthsContent = {
  eyebrow: "Studio Standards",
  title: "Why teams build with Sattar Web Studio",
  description:
    "Senior engineering execution without agency layers, fragile code, or vendor lock-in.",

  items: [
    {
      id: "senior-execution",
      title: "Senior-Led Execution",
      description:
        "Work directly with the engineers architecting and shipping your product.",
      icon: "delivery",
      points: [
        "Direct Slack & GitHub",
        "Zero account middlemen",
        "Fast technical decisions",
      ],
      order: 1,
    },
    {
      id: "clean-architecture",
      title: "Handoff-Ready Code",
      description:
        "Clear domain boundaries, strict TypeScript, and documentation from day one.",
      icon: "architecture",
      points: [
        "Modular repo structure",
        "Strict lint & type safety",
        "Full setup playbooks",
      ],
      order: 2,
    },
    {
      id: "commerce-saas",
      title: "SaaS & Commerce Depth",
      description:
        "One studio across custom web apps, Shopify stores, and headless WordPress.",
      icon: "full-stack",
      points: [
        "Next.js & Node.js apps",
        "Custom Shopify storefronts",
        "Headless WordPress builds",
      ],
      order: 3,
    },
    {
      id: "scale-resilience",
      title: "Built for Uptime",
      description:
        "Indexed databases, caching, and automated pipelines engineered for growth.",
      icon: "system-design",
      points: [
        "PostgreSQL & Redis tuning",
        "Zero-downtime CI/CD",
        "Production observability",
      ],
      order: 4,
    },
  ],
};

export const STUDIO_ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "fixed-scope",
    badge: "Milestone Driven",
    title: "Fixed-Scope Build",
    description: "Defined scope, fixed timeline, and full launch handover.",
    bestFor: "MVPs & launches",
    highlights: [
      "Blueprint & fixed quote",
      "Milestone sign-offs",
      "100% IP handover",
    ],
  },
  {
    id: "dedicated-pod",
    badge: "Recommended",
    title: "Dedicated Sprint Pod",
    description: "Embedded senior engineers shipping weekly production releases.",
    bestFor: "Scaling SaaS teams",
    highlights: [
      "Weekly live demos",
      "Full-stack & cloud",
      "Flexible priorities",
    ],
    featured: true,
  },
  {
    id: "growth-retainer",
    badge: "Ongoing Care",
    title: "Evolution Retainer",
    description: "Reserved monthly capacity for speed, upgrades, and support.",
    bestFor: "Live products",
    highlights: [
      "Reserved dev hours",
      "Speed & upgrades",
      "Priority support",
    ],
  },
];
