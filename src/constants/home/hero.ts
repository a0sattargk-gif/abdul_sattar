import type { HomeHeroContent } from "@/types/home";

export const HOME_HERO_CONTENT: HomeHeroContent = {
  eyebrow: "Precision Code. Scalable Architecture.",

  title: "We engineer digital products",
  highlightedText: "built for speed, scale, and growth.",

  description:
    "From custom SaaS & Next.js web platforms to Shopify, WordPress, and cloud APIs—Sattar Web Studio turns ambitious ideas into reliable production software.",

  primaryAction: {
    label: "Start a Project",
    href: "/contact",
    ariaLabel: "Contact Sattar Web Studio to start a software project",
  },

  secondaryAction: {
    label: "View Selected Work",
    href: "/projects",
    ariaLabel: "View selected projects by Sattar Web Studio",
  },

  technologies: [
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Shopify",
    "WordPress",
    "PostgreSQL",
    "System Design",
  ],

  pillars: [
    {
      title: "Web & SaaS Apps",
      detail: "Next.js, React & TypeScript",
    },
    {
      title: "Backend & APIs",
      detail: "Node.js, .NET & PostgreSQL",
    },
    {
      title: "E-Commerce & CMS",
      detail: "Shopify & Custom WordPress",
    },
    {
      title: "Cloud & Delivery",
      detail: "AWS, CI/CD & Code Ownership",
    },
  ],
};