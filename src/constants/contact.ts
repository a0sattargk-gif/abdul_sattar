import { createMailtoLink, PRIMARY_CONTACT_EMAIL } from "@/constants/email";
import type { ContactDetail, ContactOption, ProjectType } from "@/types/contact";

export const CONTACT_PROJECT_TYPES: ContactOption<ProjectType>[] = [
  {
    value: "web-application",
    label: "Web Application",
  },
  {
    value: "mobile-application",
    label: "Mobile Application",
  },
  {
    value: "saas-product",
    label: "SaaS Product",
  },
  {
    value: "backend-api",
    label: "Backend or API",
  },
  {
    value: "existing-project",
    label: "Existing Project",
  },
  {
    value: "other",
    label: "Other",
  },
];

export const CONTACT_DETAILS: ContactDetail[] = [
  {
    id: "email",
    label: "Direct Email",
    value: PRIMARY_CONTACT_EMAIL,
    description: "Best for RFPs, technical specs, or direct executive inquiries.",
    href: createMailtoLink(PRIMARY_CONTACT_EMAIL),
  },
  {
    id: "location",
    label: "Global Delivery",
    value: "Operating Remotely Worldwide",
    description: "Async-ready workflows with overlapping UK, EU, US & MENA hours.",
  },
  {
    id: "availability",
    label: "Current Availability",
    value: "Accepting New Projects & Retainers",
    description: "Initial architecture review and response within 1 business day.",
  },
];

export const CONTACT_EXPECTATIONS = [
  "Technical Discovery & Architectural Roadmap",
  "Dedicated Solutions Architect on Every Account",
  "Agile Sprint Delivery with Bi-weekly Progress Demos",
  "Full Code, Database Schema & IP Ownership",
];
