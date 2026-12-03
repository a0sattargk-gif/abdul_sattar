import { createMailtoLink, PRIMARY_CONTACT_EMAIL } from "@/constants/email";
import type { TeamMember } from "@/types/team";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "abdul-sattar",
    name: "Abdul Sattar",
    initials: "AS",
    role: "CEO & Principal Solutions Architect",
    department: "Leadership & Architecture",
    badge: "Founder & CEO",
    isLeadership: true,
    avatarImage: "/images/abdul-sattar.webp",
    headline:
      "Leading system architecture, engineering quality, and end-to-end digital product delivery.",
    shortBio:
      "Leads architecture and full-cycle delivery across Next.js, Node.js, Shopify, and cloud systems.",
    fullBio: [
      "As Founder & CEO of Sattar Web Studio, Abdul Sattar directs system architecture, code standards, and technical partnerships across every client build.",
      "Working across React, Next.js, TypeScript, Node.js, Shopify, WordPress, and AWS, he stays hands-on from discovery blueprinting through production launch.",
    ],
    experience: "Principal Architect",
    focusArea: "Architecture & Full-Stack",
    availability: "Technical Discovery",
    coreSkills: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "AWS",
      "Shopify",
      "System Design",
    ],
    skillGroups: [
      {
        category: "Frontend",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        category: "Backend & Data",
        items: ["Node.js", "NestJS", "PostgreSQL", "Redis"],
      },
      {
        category: "Platforms & Cloud",
        items: ["Shopify", "WordPress", "AWS", "Clean Architecture"],
      },
    ],
    responsibilities: [
      "System architecture and technical discovery across client builds",
      "Scalable APIs, relational schemas, and cloud infrastructure",
      "Code reviews, CI/CD standards, and production delivery",
    ],
    deliverables: [
      "SaaS & Web Platforms",
      "Architecture Blueprints",
      "Cloud & API Systems",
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
    department: "Full-Stack Engineering",
    badge: "MERN Engineer",
    avatarImage: "/images/aoun.png",
    headline:
      "Building responsive full-stack web applications, REST APIs, and MongoDB/Node.js systems.",
    shortBio:
      "Builds end-to-end MERN applications with React interfaces, Express APIs, and MongoDB.",
    fullBio: [
      "Aoun is a MERN Stack Developer focused on shipping reliable, user-friendly full-stack JavaScript applications from database schema to frontend UI.",
      "Across MongoDB, Express.js, React, and Node.js, he builds clean REST APIs, role-based auth flows, and responsive dashboards.",
    ],
    experience: "MERN Specialist",
    focusArea: "MongoDB, Express & React",
    availability: "Full-Stack Sprints",
    coreSkills: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "TypeScript",
      "REST APIs",
    ],
    skillGroups: [
      {
        category: "Frontend",
        items: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
      },
      {
        category: "Backend & APIs",
        items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
      },
      {
        category: "Database",
        items: ["MongoDB", "Mongoose", "Aggregation Pipelines"],
      },
    ],
    responsibilities: [
      "Full-stack MERN web apps, dashboards, and client portals",
      "Mongoose schema modeling and RESTful Express endpoints",
      "JWT authentication and third-party API integrations",
    ],
    deliverables: [
      "MERN Web Applications",
      "REST APIs & Auth Systems",
      "Admin & Analytics Portals",
    ],
  },
  {
    slug: "imran",
    name: "Imran",
    initials: "IM",
    role: "Shopify & Next.js Developer",
    department: "E-Commerce & Frontend",
    badge: "Shopify & Next.js",
    avatarImage: "/images/imran.jpeg",
    headline:
      "Engineering high-converting Shopify storefronts and fast headless Next.js experiences.",
    shortBio:
      "Crafts custom Shopify Liquid themes and fast headless Next.js storefronts built to convert.",
    fullBio: [
      "Imran leads e-commerce and modern frontend execution at Sattar Web Studio as our Shopify & Next.js Developer.",
      "He builds custom Shopify Online Store 2.0 themes and Next.js headless storefronts tuned for mobile speed, SEO, and checkout conversion.",
    ],
    experience: "Commerce & Next.js",
    focusArea: "Shopify & Next.js SSR",
    availability: "Storefront Builds",
    coreSkills: [
      "Shopify",
      "Liquid",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    skillGroups: [
      {
        category: "Shopify",
        items: ["Online Store 2.0", "Liquid", "Storefront API", "Metafields"],
      },
      {
        category: "Next.js & UI",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        category: "Performance",
        items: ["Core Web Vitals", "Technical SEO", "Conversion UX"],
      },
    ],
    responsibilities: [
      "Custom Shopify themes and modular Online Store 2.0 sections",
      "Headless storefronts with Next.js and Storefront API",
      "Core Web Vitals, mobile UX, and checkout optimization",
    ],
    deliverables: [
      "Custom Shopify Storefronts",
      "Headless Next.js Commerce",
      "High-Speed Landing Pages",
    ],
  },
  {
    slug: "shazad",
    name: "Shazad",
    initials: "SH",
    role: ".NET Developer",
    department: "Enterprise Backend",
    badge: ".NET Engineer",
    avatarImage: "/images/shazad.png",
    headline:
      "Delivering secure enterprise APIs, clean architecture backends, and SQL systems in .NET.",
    shortBio:
      "Engineers secure ASP.NET Core APIs, Entity Framework data layers, and SQL Server systems.",
    fullBio: [
      "Shazad drives enterprise backend development and Microsoft-stack integrations at Sattar Web Studio.",
      "Using C#, ASP.NET Core, Entity Framework Core, and SQL Server, he builds clean-architecture APIs designed for security and scale.",
    ],
    experience: ".NET Specialist",
    focusArea: "ASP.NET Core & SQL",
    availability: "Backend & APIs",
    coreSkills: [
      ".NET",
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "EF Core",
      "Azure",
    ],
    skillGroups: [
      {
        category: ".NET Platform",
        items: [".NET 8+", "C#", "ASP.NET Core", "Background Workers"],
      },
      {
        category: "Data Layer",
        items: ["Entity Framework Core", "SQL Server", "LINQ"],
      },
      {
        category: "Architecture",
        items: ["Clean Architecture", "REST APIs", "Azure Services"],
      },
    ],
    responsibilities: [
      "ASP.NET Core Web APIs with clean OpenAPI contracts",
      "Normalized SQL Server schemas and EF Core migrations",
      "Legacy .NET modernization and Azure deployments",
    ],
    deliverables: [
      "Enterprise .NET Web APIs",
      "SQL Server Data Platforms",
      ".NET System Modernization",
    ],
  },
];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM_MEMBERS.find((member) => member.slug === slug);
}

export function getOtherTeamMembers(currentSlug: string): TeamMember[] {
  return TEAM_MEMBERS.filter((member) => member.slug !== currentSlug);
}
