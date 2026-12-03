import type { AboutCTAContent } from "@/types/about";

export const ABOUT_CTA_CONTENT: AboutCTAContent = {
  eyebrow: "Start a Project",

  title: "Ready to ship your next build with confidence?",

  description:
    "Share your goals and our engineers will map the cleanest technical path forward.",

  primaryAction: {
    label: "Schedule a Call",
    href: "/contact",
    ariaLabel: "Contact Sattar Web Studio to schedule a discovery call",
  },

  secondaryAction: {
    label: "Explore Services",
    href: "/services",
    ariaLabel: "Browse Sattar Web Studio engineering services",
  },
};
