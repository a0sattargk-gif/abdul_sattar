import type { ReactNode } from "react";
import { Blocks, Cloud, Code2, Cpu, Database, Layers, Network, Server } from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
}

/**
 * Renders recognizable brand and domain SVG marks for technology stack cards.
 */
export function TechIcon({ name, className = "size-5" }: TechIconProps) {
  const icons: Record<string, ReactNode> = {
    React: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.6" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    ),
    "Next.js": (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M8.5 16V8l7.8 9.8M15.5 8v4.8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    TypeScript: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M6.5 11.5h5M9 11.5v6M17.5 12.2c-.5-.5-1.2-.7-1.9-.7-1.2 0-2 .6-2 1.6 0 1.1.9 1.5 2.1 1.8 1.2.3 2 .7 2 1.8 0 1.1-.9 1.8-2.2 1.8-.9 0-1.7-.3-2.3-.9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    "Tailwind CSS": (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6.5 10.5c1-3 3.2-4.5 6.5-4.5 4.2 0 4.8 3.2 6.5 3.6 1.2.3 2.2-.2 3-1.1-1 3-3.2 4.5-6.5 4.5-4.2 0-4.8-3.2-6.5-3.6-1.2-.3-2.2.2-3 1.1ZM1.5 16.5c1-3 3.2-4.5 6.5-4.5 4.2 0 4.8 3.2 6.5 3.6 1.2.3 2.2-.2 3-1.1-1 3-3.2 4.5-6.5 4.5-4.2 0-4.8-3.2-6.5-3.6-1.2-.3-2.2.2-3 1.1Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    "Node.js": (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5L20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 14.8v-5.6l5 5.6V9.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    NestJS: <Server className={className} aria-hidden="true" />,
    "REST & GraphQL": (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <polygon
          points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <polygon
          points="12,3 19.8,16.5 4.2,16.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="3" r="1.4" fill="currentColor" />
        <circle cx="19.8" cy="16.5" r="1.4" fill="currentColor" />
        <circle cx="4.2" cy="16.5" r="1.4" fill="currentColor" />
      </svg>
    ),
    Shopify: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6.2 7.2L4.5 20h15L17.8 7.2H6.2Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 7.2V5.8a2.8 2.8 0 0 1 5.6 0v1.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M13.5 11.4c-.5-.3-1.2-.5-1.8-.3-.9.2-1.3.9-1.1 1.6.3 1 2.5 1.1 2.7 2.4.2 1-.6 1.8-1.7 1.9-.8.1-1.6-.2-2.1-.7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
    WordPress: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M6.2 9l3.3 8.8 2.5-6.6 2.5 6.6L17.8 9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    PostgreSQL: <Database className={className} aria-hidden="true" />,
    Supabase: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M13.2 2.8L5.2 13.5h6.5l-.9 7.7 8-10.7h-6.5l.9-7.7Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
    Redis: <Layers className={className} aria-hidden="true" />,
    AWS: <Cloud className={className} aria-hidden="true" />,
    "System Design": <Cpu className={className} aria-hidden="true" />,
    "Clean Architecture": <Blocks className={className} aria-hidden="true" />,
    Microservices: <Network className={className} aria-hidden="true" />,
  };

  return icons[name] ?? <Code2 className={className} aria-hidden="true" />;
}
