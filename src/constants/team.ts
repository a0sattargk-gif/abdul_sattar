import { createMailtoLink, PRIMARY_CONTACT_EMAIL } from "@/constants/email";
import type { TeamMember } from "@/types/team";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "abdul-sattar",
    name: "Abdul Sattar",
    initials: "AS",
    role: "CEO & Principal Solutions Architect",
    department: "Executive Leadership & Architecture",
    badge: "Founder & CEO",
    isLeadership: true,
    avatarImage: "/images/abdul-sattar.webp",
    headline:
      "Leading Sattar Web Studio's technical vision, system architecture, and full-cycle digital product delivery.",
    shortBio:
      "Founder & CEO overseeing system architecture, full-stack web engineering, e-commerce platforms, and client product strategy across Next.js, Node.js, Shopify, WordPress, and AWS cloud infrastructure.",
    fullBio: [
      "As Founder & CEO of Sattar Web Studio, Abdul Sattar leads architectural strategy, engineering standards, and technical client partnerships across every engagement.",
      "With hands-on expertise spanning React, Next.js, TypeScript, Node.js, NestJS, Shopify, WordPress, PostgreSQL, Redis, and AWS, he ensures every platform is designed with modular clean architecture, sub-second UX, and long-term maintainability from day one.",
      "Rather than stepping back from the codebase, he stays directly involved in discovery blueprinting, schema design, code reviews, and delivery milestones so every client ships production software with 100% confidence.",
    ],
    experience: "Full-Cycle Architect",
    focusArea: "Architecture, Full-Stack & Delivery Leadership",
    availability: "Technical Discovery & Executive Advisory",
    coreSkills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "NestJS",
      "Shopify",
      "WordPress",
      "PostgreSQL",
      "Supabase",
      "Redis",
      "AWS",
      "REST & GraphQL",
      "System Design",
      "Clean Architecture",
      "Microservices",
    ],
    skillGroups: [
      {
        category: "Frontend & Experience",
        items: ["React", "Next.js (App Router)", "TypeScript", "Tailwind CSS", "Design Systems"],
      },
      {
        category: "Backend & Data",
        items: ["Node.js", "NestJS", "REST & GraphQL", "PostgreSQL", "Supabase", "Redis"],
      },
      {
        category: "Platforms & Cloud Architecture",
        items: ["Shopify", "WordPress", "AWS", "System Design", "Clean Architecture", "Microservices"],
      },
    ],
    responsibilities: [
      "Technical discovery, system blueprinting, and architectural governance across agency builds",
      "Designing distributed backend APIs, relational data models, and caching layers",
      "Leading engineering pods across custom SaaS apps, Shopify stores, and WordPress flagships",
      "Enforcing clean code standards, CI/CD pipelines, Core Web Vitals, and complete IP handover",
    ],
    deliverables: [
      "End-to-End SaaS & Web Platforms",
      "System Architecture Blueprints",
      "Scalable APIs & Cloud Infrastructure",
      "High-Conversion E-Commerce & CMS Solutions",
    ],
    socials: [
      { label: "GitHub", href: "https://github.com/sattar-dev" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-sattar-dev/" },
      { label: "Email", href: createMailtoLink(PRIMARY_CONTACT_EMAIL, "Leadership Inquiry - Sattar Web Studio") },
    ],
  },
  {
    slug: "aoun",
    name: "Aoun",
    initials: "AO",
    role: "MERN Stack Developer",
    department: "Full-Stack JavaScript Engineering",
    badge: "MERN Engineer",
    headline:
      "Building responsive full-stack web applications, REST APIs, and scalable MongoDB/Node.js systems.",
    shortBio:
      "Specializes in end-to-end MERN stack development—crafting intuitive React interfaces backed by fast Express.js APIs, Node.js services, and structured MongoDB data pipelines.",
    fullBio: [
      "Aoun is a dedicated MERN Stack Developer at Sattar Web Studio focused on shipping reliable, user-friendly full-stack JavaScript applications from database schema to frontend state.",
      "Working fluently across MongoDB, Express.js, React, and Node.js, he builds clean RESTful APIs, role-based authentication flows, real-time dashboards, and responsive component libraries styled with Tailwind CSS.",
      "He collaborates closely during weekly agency sprints to turn complex product workflows into fast, maintainable modules covered by clean validation and intuitive user feedback.",
    ],
    experience: "MERN Specialist",
    focusArea: "MongoDB, Express.js, React & Node.js",
    availability: "Active Sprint Pods & Full-Stack Builds",
    coreSkills: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "REST APIs",
      "Tailwind CSS",
      "JWT Authentication",
      "Mongoose",
    ],
    skillGroups: [
      {
        category: "Frontend & UI State",
        items: ["React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Responsive Dashboards"],
      },
      {
        category: "Backend & API Layer",
        items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Input Validation"],
      },
      {
        category: "Database & Tooling",
        items: ["MongoDB", "Mongoose ODM", "Aggregation Pipelines", "Git & CI/CD"],
      },
    ],
    responsibilities: [
      "Architecting modular MERN applications for SaaS dashboards, portals, and internal business tools",
      "Designing Mongoose schemas, indexing strategies, and performant REST endpoints",
      "Building reusable React UI components with smooth form validation and loading states",
      "Implementing secure JWT session handling, RBAC permissions, and third-party API integrations",
    ],
    deliverables: [
      "Full-Stack MERN Web Applications",
      "RESTful Backend Services & Auth Systems",
      "Interactive Admin & Analytics Portals",
    ],
  },
  {
    slug: "imran",
    name: "Imran",
    initials: "IM",
    role: "Shopify & Next.js Developer",
    department: "E-Commerce & Modern Frontend Engineering",
    badge: "Shopify & Next.js",
    headline:
      "Engineering high-converting Shopify storefronts and blazing-fast headless Next.js commerce experiences.",
    shortBio:
      "Focused on modern storefront engineering—combining custom Shopify Liquid architecture and Storefront APIs with SSR/ISR Next.js experiences tuned for conversion and speed.",
    fullBio: [
      "Imran leads e-commerce and modern frontend execution at Sattar Web Studio as our Shopify & Next.js Developer.",
      "Whether building custom Shopify Online Store 2.0 themes in Liquid or pairing Shopify Storefront APIs with Next.js App Router, he delivers crisp, conversion-driven shopping journeys with near-instant page transitions.",
      "He places relentless emphasis on mobile responsiveness, clean semantic markup, Core Web Vitals optimization, and seamless cart/checkout customizations tailored to brand growth.",
    ],
    experience: "Commerce & Next.js",
    focusArea: "Shopify Storefronts & Next.js SSR",
    availability: "E-Commerce Builds & Headless Storefronts",
    coreSkills: [
      "Shopify",
      "Shopify Liquid",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Storefront API",
      "Headless Commerce",
      "SEO & Core Web Vitals",
      "Custom Themes",
    ],
    skillGroups: [
      {
        category: "Shopify Ecosystem",
        items: ["Shopify Online Store 2.0", "Liquid Templating", "Storefront & Admin APIs", "Custom Sections & Metafields"],
      },
      {
        category: "Next.js & React Frontend",
        items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "ISR & SSR Rendering"],
      },
      {
        category: "Growth & Optimization",
        items: ["Core Web Vitals Tuning", "Structured SEO Schema", "Conversion UX", "Analytics & Pixel Setup"],
      },
    ],
    responsibilities: [
      "Developing bespoke Shopify themes and reusable modular section libraries for e-commerce brands",
      "Architecting headless commerce storefronts powered by Next.js and the Shopify Storefront API",
      "Optimizing Lighthouse scores, image delivery, and script loading for peak checkout conversion",
      "Integrating custom product configurators, filtering, subscriptions, and payment workflows",
    ],
    deliverables: [
      "Custom Shopify 2.0 Storefronts",
      "Headless Next.js Commerce Platforms",
      "High-Speed Product & Brand Landing Pages",
    ],
  },
  {
    slug: "shazad",
    name: "Shazad",
    initials: "SH",
    role: ".NET Developer",
    department: "Enterprise Backend & Microsoft Stack",
    badge: ".NET Engineer",
    headline:
      "Delivering secure, high-throughput enterprise APIs, clean architecture backends, and SQL systems in .NET.",
    shortBio:
      "Specializes in C#, ASP.NET Core, Entity Framework, and SQL Server—building structured, type-safe enterprise backends and microservices with high reliability.",
    fullBio: [
      "Shazad serves as .NET Developer at Sattar Web Studio, driving enterprise backend development, API design, and Microsoft-stack integrations.",
      "With strong foundations in C#, ASP.NET Core, Entity Framework Core, and SQL Server, he implements clean-architecture web APIs engineered for strict security, predictable maintainability, and heavy transactional workloads.",
      "He works seamlessly with frontend and cloud teams to integrate robust .NET services with modern Next.js clients, enterprise ERPs, and Azure cloud deployments.",
    ],
    experience: ".NET & C# Specialist",
    focusArea: "ASP.NET Core, C# & Enterprise SQL",
    availability: "Enterprise APIs & Backend Modernization",
    coreSkills: [
      ".NET",
      "C#",
      "ASP.NET Core",
      "Entity Framework Core",
      "SQL Server",
      "REST APIs",
      "Clean Architecture",
      "Microservices",
      "LINQ",
      "Azure",
    ],
    skillGroups: [
      {
        category: ".NET Core Platform",
        items: [".NET 8+", "C#", "ASP.NET Core Web API", "Dependency Injection", "Background Workers"],
      },
      {
        category: "Data & Persistence",
        items: ["Entity Framework Core", "Microsoft SQL Server", "LINQ", "Query Optimization & Migrations"],
      },
      {
        category: "Architecture & Cloud",
        items: ["Clean Architecture", "CQRS / Repository Patterns", "REST API Contracts", "Azure App Services"],
      },
    ],
    responsibilities: [
      "Engineering resilient ASP.NET Core REST APIs with strict DTO validation and Swagger/OpenAPI contracts",
      "Designing normalized SQL Server schemas, Entity Framework migrations, and tuned LINQ queries",
      "Modernizing legacy .NET monoliths into cleanly layered or modular microservice architectures",
      "Implementing role-based identity policies, automated testing suites, and structured diagnostics logging",
    ],
    deliverables: [
      "Enterprise ASP.NET Core Web APIs",
      "SQL Server Data Platforms & Migrations",
      "Legacy .NET System Modernization",
    ],
  },
];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM_MEMBERS.find((member) => member.slug === slug);
}

export function getOtherTeamMembers(currentSlug: string): TeamMember[] {
  return TEAM_MEMBERS.filter((member) => member.slug !== currentSlug);
}
