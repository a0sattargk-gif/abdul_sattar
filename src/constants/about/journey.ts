import type { CareerJourneyContent } from "@/types/about";

export const ABOUT_CAREER_JOURNEY: CareerJourneyContent = {
  eyebrow: "How Sattar Web Studio Works",
  title: "A disciplined four-stage studio delivery lifecycle",
  description:
    "Rather than improvising mid-build, Sattar Web Studio guides every client through an end-to-end delivery process built for predictable milestones and resilient production launches.",

  items: [
    {
      id: "discovery-architecture",
      period: "Stage 01",
      title: "Technical Discovery & System Blueprinting",
      role: "Strategy & Architecture",
      description:
        "We align business objectives with technical reality early—auditing existing codebases, mapping core data entities, and defining clean API contracts before sprint development begins.",
      icon: "foundation",
      highlights: [
        "Product requirements breakdown and critical-path prioritization",
        "Database schema modeling, API contracts, and platform selection (Next.js, Shopify, WordPress)",
        "Milestone schedule with clear scope boundaries and risk mitigation",
      ],
      technologies: ["System Design", "Data Modeling", "Technical Specs", "Roadmapping"],
      order: 1,
    },
    {
      id: "design-engineering",
      period: "Stage 02",
      title: "Interface Craft & Full-Stack Implementation",
      role: "Sprint Execution",
      description:
        "Our engineers build clean, modular frontend interfaces and scalable backend services side by side, shipping testable previews to staging every week.",
      icon: "professional",
      highlights: [
        "Component-driven UI design systems with strict TypeScript & accessibility",
        "API orchestration with Node.js, NestJS, PostgreSQL, and Redis caching",
        "Weekly live staging walkthroughs so stakeholders steer progress continuously",
      ],
      technologies: ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "Shopify", "WordPress"],
      order: 2,
    },
    {
      id: "hardening-qa",
      period: "Stage 03",
      title: "Security, Performance & QA Hardening",
      role: "Production Readiness",
      description:
        "Before any release goes live, Sattar Web Studio validates Core Web Vitals, query efficiency, error recovery, and authentication boundaries across real device viewports.",
      icon: "growth",
      highlights: [
        "Lighthouse, bundle size, and database query latency optimization",
        "Role-based access checks, input validation, and automated CI checks",
        "Cross-device visual and responsive verification from mobile to desktop",
      ],
      technologies: ["Core Web Vitals", "Automated CI", "Security Audits", "PostgreSQL"],
      order: 3,
    },
    {
      id: "launch-evolution",
      period: "Stage 04",
      title: "Cloud Launch, Documentation & Growth Retainers",
      role: "Scale & Ownership",
      description:
        "Zero-downtime deployment paired with clear operational documentation, clean repository handover, or ongoing studio retainer support as traffic scales.",
      icon: "leadership",
      highlights: [
        "Zero-downtime cloud deployment pipelines on AWS, Vercel, and Supabase",
        "Architecture playbooks and clean repository documentation for in-house teams",
        "Optional ongoing sprint retainers for new features, A/B experiments, and scaling",
      ],
      technologies: ["AWS", "Supabase", "CI/CD Pipelines", "Observability"],
      order: 4,
    },
  ],
};
