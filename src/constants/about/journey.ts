import type { CareerJourneyContent } from "@/types/about";

export const ABOUT_CAREER_JOURNEY: CareerJourneyContent = {
  eyebrow: "How We Deliver",
  title: "Four stages from blueprint to scale",
  description:
    "Every build follows a predictable engineering workflow—shipping weekly to staging with full code ownership.",

  items: [
    {
      id: "discovery-architecture",
      period: "Stage 01",
      title: "Discovery & Architecture",
      role: "Strategy & Specs",
      description:
        "We audit requirements, model core data, and lock scope before sprint one begins.",
      icon: "foundation",
      highlights: [
        "Product scope & critical path",
        "Database schema & API contracts",
        "Clear milestone & sprint plan",
      ],
      technologies: ["System Design", "Data Modeling", "Technical Specs", "Roadmapping"],
      order: 1,
    },
    {
      id: "design-engineering",
      period: "Stage 02",
      title: "Design & Full-Stack Build",
      role: "Weekly Sprints",
      description:
        "Frontend interfaces and backend APIs ship together to live staging every week.",
      icon: "professional",
      highlights: [
        "Modular UI with strict TypeScript",
        "Scalable APIs & data workflows",
        "Weekly live staging walkthroughs",
      ],
      technologies: ["React", "Next.js", "Node.js", "Shopify", "WordPress"],
      order: 2,
    },
    {
      id: "hardening-qa",
      period: "Stage 03",
      title: "Performance & Security QA",
      role: "Quality Gate",
      description:
        "Every release is benchmarked for Core Web Vitals, query speed, and security.",
      icon: "growth",
      highlights: [
        "Speed & Lighthouse optimization",
        "Auth, validation & CI checks",
        "Cross-device responsive testing",
      ],
      technologies: ["Core Web Vitals", "Automated CI", "Security Audits", "PostgreSQL"],
      order: 3,
    },
    {
      id: "launch-evolution",
      period: "Stage 04",
      title: "Cloud Launch & Ownership",
      role: "Scale & Handoff",
      description:
        "Zero-downtime deployment backed by clean documentation and full repository handover.",
      icon: "leadership",
      highlights: [
        "Automated cloud CI/CD pipelines",
        "Clean docs & team onboarding",
        "Optional sprint growth retainers",
      ],
      technologies: ["AWS", "Vercel", "Supabase", "Observability"],
      order: 4,
    },
  ],
};
