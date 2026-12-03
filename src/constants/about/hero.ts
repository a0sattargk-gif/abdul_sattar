import type { AboutHeroContent } from "@/types/about";

export const ABOUT_HERO_CONTENT: AboutHeroContent = {
  eyebrow: "About Sattar Web Studio",
  statusBadge: "Q2–Q3 Partner Capacity Open",

  title: "An engineering-first agency built for",
  highlightedText: "clarity, speed, and longevity.",

  description:
    "Sattar Web Studio is an independent digital product and software engineering agency. We help founders, e-commerce brands, and growing companies turn complex technical roadmaps into fast, maintainable web applications and commerce platforms.",

  secondaryDescription:
    "Unlike bloated traditional agencies, every engagement at Sattar Web Studio is led directly by senior engineers—combining clean architecture, transparent weekly sprints, and zero vendor lock-in.",

  studioPillars: [
    {
      code: "01",
      title: "Architecture & Product Discovery",
      detail: "System blueprints, data modeling & technical scoping before a single line is billed.",
    },
    {
      code: "02",
      title: "Custom Web, SaaS & Mobile Systems",
      detail: "React, Next.js, TypeScript, Node.js & PostgreSQL engineered for long-term scale.",
    },
    {
      code: "03",
      title: "Shopify & WordPress Platforms",
      detail: "High-converting storefronts, headless builds & custom theme engineering.",
    },
    {
      code: "04",
      title: "Cloud Ops & Complete IP Handover",
      detail: "Automated CI/CD, observability, and 100% client-owned codebases.",
    },
  ],

  primaryAction: {
    label: "Start a Conversation",
    href: "/contact",
    ariaLabel: "Contact Sattar Web Studio to start a software engineering conversation",
  },

  secondaryAction: {
    label: "Explore Case Studies",
    href: "/projects",
    ariaLabel: "Explore software engineering case studies by Sattar Web Studio",
  },

  stats: [
    {
      id: "deployments",
      value: "15+",
      label: "Systems Shipped",
      sublabel: "SaaS, Web & Commerce",
    },
    {
      id: "velocity",
      value: "Weekly",
      label: "Sprint Releases",
      sublabel: "Staging & Live Demos",
    },
    {
      id: "ownership",
      value: "100%",
      label: "IP Ownership",
      sublabel: "Clean Git & Docs",
    },
  ],
};
