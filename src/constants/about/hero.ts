import type { AboutHeroContent } from "@/types/about";

export const ABOUT_HERO_CONTENT: AboutHeroContent = {
  eyebrow: "About Sattar Web Studio",

  title: "Senior-led engineering built for",
  highlightedText: "speed, clarity, and scale.",

  description:
    "We help founders and growing brands ship fast, maintainable web apps, SaaS platforms, and commerce systems—with zero agency bloat.",

  studioPillars: [
    {
      code: "01",
      title: "Architecture & Scoping",
      detail: "System blueprints and data models mapped before sprint one.",
    },
    {
      code: "02",
      title: "Web, SaaS & Mobile",
      detail: "Next.js, React, TypeScript & Node.js engineered to scale.",
    },
    {
      code: "03",
      title: "Shopify & WordPress",
      detail: "Custom storefronts and headless builds tuned for conversion.",
    },
    {
      code: "04",
      title: "Cloud & IP Ownership",
      detail: "Automated CI/CD pipelines with 100% client-owned code.",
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
      sublabel: "SaaS & Commerce",
    },
    {
      id: "velocity",
      value: "Weekly",
      label: "Sprint Releases",
      sublabel: "Live Staging",
    },
    {
      id: "ownership",
      value: "100%",
      label: "IP Ownership",
      sublabel: "Clean Git & Docs",
    },
  ],
};
