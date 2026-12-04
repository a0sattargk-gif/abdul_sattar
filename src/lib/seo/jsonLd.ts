import { asImageSrc, type Content } from "@prismicio/client";

import { PRIMARY_CONTACT_EMAIL } from "@/constants/email";
import { FOOTER_SOCIAL_LINKS } from "@/constants/footer";
import { HOME_ABOUT_CONTENT } from "@/constants/home/about";
import { HOME_FAQS } from "@/constants/home/faq";
import type { TeamMember } from "@/types/team";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.APP_URL ||
  "https://sattarwebstudio.com"
).replace(/\/+$/, "");

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

function getExternalSocialUrls(): string[] {
  return FOOTER_SOCIAL_LINKS.filter((link) =>
    link.href.startsWith("http")
  ).map((link) => link.href);
}

/**
 * Builds the global Organization & ProfessionalService schema node.
 */
export function buildOrganizationNode() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORGANIZATION_ID,
    name: "Sattar Web Studio",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/Sattar%20WebStudio%20Tech%20Logo.webp`,
    },
    image: `${SITE_URL}/images/Sattar%20WebStudio%20Tech%20Logo.webp`,
    email: PRIMARY_CONTACT_EMAIL,
    description:
      "Full-cycle software engineering and digital product agency building scalable web platforms, Shopify & WordPress solutions, mobile apps, APIs, and cloud systems.",
    founder: {
      "@type": "Person",
      name: "Abdul Sattar",
      jobTitle: "CEO & Principal Solutions Architect",
      url: `${SITE_URL}/team/abdul-sattar`,
    },
    sameAs: getExternalSocialUrls(),
    knowsAbout: HOME_ABOUT_CONTENT.technologies.map((tech) => tech.name),
  };
}

/**
 * Builds the global WebSite schema node.
 */
export function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Sattar Web Studio",
    url: SITE_URL,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}

/**
 * Builds the root layout JSON-LD graph shared across all routes.
 */
export function buildRootJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildOrganizationNode(), buildWebSiteNode()],
  };
}

/**
 * Builds a Schema.org BreadcrumbList node from ordered path entries.
 */
export function buildBreadcrumbNode(items: BreadcrumbEntry[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

/**
 * Builds Home page JSON-LD (WebPage + FAQPage derived from HOME_FAQS).
 */
export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Sattar Web Studio | Digital Product & Software Engineering Agency",
        description:
          "Sattar Web Studio is a full-cycle software engineering and digital product agency building scalable web platforms, Shopify & WordPress solutions, mobile apps, APIs, and cloud systems.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

/**
 * Builds About page JSON-LD (AboutPage + BreadcrumbList + Organization reference).
 */
export function buildAboutJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: "About Sattar Web Studio | Software Engineering & Digital Product Agency",
        description:
          "Discover how Sattar Web Studio partners with ambitious founders and enterprises to architect scalable Next.js, SaaS, Shopify, WordPress, and cloud systems.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORGANIZATION_ID },
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };
}

/**
 * Builds Contact page JSON-LD (ContactPage + BreadcrumbList).
 */
export function buildContactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: "Contact | Sattar Web Studio",
        description:
          "Discuss a full-stack web, mobile, SaaS, API, dashboard, or software architecture project.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: PRIMARY_CONTACT_EMAIL,
          availableLanguage: ["English"],
          url: `${SITE_URL}/contact`,
        },
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };
}

/**
 * Builds Team listing JSON-LD (CollectionPage + BreadcrumbList + ItemList of Person).
 */
export function buildTeamJsonLd(members: TeamMember[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/team#webpage`,
        url: `${SITE_URL}/team`,
        name: "Our Team | Sattar Web Studio",
        description:
          "Meet the leadership and software engineering team at Sattar Web Studio.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Team", path: "/team" },
      ]),
      {
        "@type": "ItemList",
        name: "Sattar Web Studio Engineering Team",
        itemListElement: members.map((member, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Person",
            "@id": `${SITE_URL}/team/${member.slug}#person`,
            name: member.name,
            jobTitle: member.role,
            description: member.shortBio,
            url: `${SITE_URL}/team/${member.slug}`,
            image: member.avatarImage
              ? `${SITE_URL}${member.avatarImage}`
              : undefined,
            knowsAbout: member.coreSkills,
            worksFor: { "@id": ORGANIZATION_ID },
          },
        })),
      },
    ],
  };
}

/**
 * Builds Team member detail JSON-LD (ProfilePage + BreadcrumbList + Person).
 */
export function buildTeamMemberJsonLd(member: TeamMember) {
  const memberUrl = `${SITE_URL}/team/${member.slug}`;
  const externalSocials = member.socials
    ?.filter((social) => social.href.startsWith("http"))
    .map((social) => social.href);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${memberUrl}#webpage`,
        url: memberUrl,
        name: `${member.name} — ${member.role} | Sattar Web Studio`,
        description: member.shortBio,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": `${memberUrl}#person` },
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Team", path: "/team" },
        { name: member.name, path: `/team/${member.slug}` },
      ]),
      {
        "@type": "Person",
        "@id": `${memberUrl}#person`,
        name: member.name,
        jobTitle: member.role,
        description: member.headline,
        url: memberUrl,
        image: member.avatarImage
          ? `${SITE_URL}${member.avatarImage}`
          : undefined,
        knowsAbout: member.coreSkills,
        sameAs: externalSocials && externalSocials.length > 0 ? externalSocials : undefined,
        worksFor: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

/**
 * Builds Services listing JSON-LD from Prismic service documents.
 */
export function buildServicesListingJsonLd(services: Content.ServiceDocument[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/services#webpage`,
        url: `${SITE_URL}/services`,
        name: "Services | Sattar Web Studio",
        description:
          "Full-stack development services for frontend, backend, mobile applications, and software architecture.",
        isPartOf: { "@id": WEBSITE_ID },
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
      {
        "@type": "ItemList",
        name: "Software Engineering Services",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.data.service_name || service.uid,
            description: service.data.short_description || undefined,
            url: `${SITE_URL}/services/${service.uid}`,
            image: asImageSrc(service.data.card_image) || undefined,
            provider: { "@id": ORGANIZATION_ID },
          },
        })),
      },
    ],
  };
}

/**
 * Builds Projects listing JSON-LD from Prismic project documents.
 */
export function buildProjectsListingJsonLd(projects: Content.ProjectDocument[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#webpage`,
        url: `${SITE_URL}/projects`,
        name: "Projects | Sattar Web Studio",
        description:
          "Explore full-stack projects, SaaS platforms, dashboards, mobile applications, and software architecture case studies.",
        isPartOf: { "@id": WEBSITE_ID },
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
      ]),
      {
        "@type": "ItemList",
        name: "Selected Case Studies & Projects",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.data.project_name || project.uid,
            description: project.data.project_description || undefined,
            url: `${SITE_URL}/projects/${project.uid}`,
            image: asImageSrc(project.data.card_thumnail) || undefined,
            creator: { "@id": ORGANIZATION_ID },
          },
        })),
      },
    ],
  };
}

/**
 * Builds Blog listing JSON-LD from Prismic blog_post documents.
 */
export function buildBlogListingJsonLd(posts: Content.BlogPostDocument[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: "Blog | Sattar Web Studio",
        description:
          "Practical articles about full-stack development, Next.js, React, Node.js, databases, architecture, and production software engineering.",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
      {
        "@type": "ItemList",
        name: "Engineering Articles",
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "BlogPosting",
            headline: post.data.listing_title || post.uid,
            description: post.data.listing_excerpt || undefined,
            url: `${SITE_URL}/blog/${post.uid}`,
            image: post.data.thumbnail?.url || undefined,
            datePublished: post.first_publication_date,
            author: {
              "@type": "Person",
              name: post.data.author_name || "Abdul Sattar",
            },
          },
        })),
      },
    ],
  };
}
