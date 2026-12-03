import Image from "next/image";
import { Code2 } from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
}

const TECH_LOGO_SRC: Record<string, string> = {
  React: "/images/tech/react.svg",
  "Next.js": "/images/tech/nextjs.svg",
  TypeScript: "/images/tech/typescript.svg",
  "Tailwind CSS": "/images/tech/tailwindcss.svg",
  "Node.js": "/images/tech/nodejs.svg",
  NestJS: "/images/tech/nestjs.svg",
  "REST & GraphQL": "/images/tech/graphql.svg",
  Shopify: "/images/tech/shopify.svg",
  WordPress: "/images/tech/wordpress.svg",
  PostgreSQL: "/images/tech/postgresql.svg",
  Supabase: "/images/tech/supabase.svg",
  Redis: "/images/tech/redis.svg",
  AWS: "/images/tech/aws.svg",
  "System Design": "/images/tech/system-design.svg",
  "Clean Architecture": "/images/tech/clean-architecture.svg",
  Microservices: "/images/tech/microservices.svg",
};

/**
 * Renders the actual brand or architectural logo image for each technology stack item.
 */
export function TechIcon({ name, className = "size-7" }: TechIconProps) {
  const src = TECH_LOGO_SRC[name];

  if (!src) {
    return <Code2 className={`${className} text-navy-700`} aria-hidden="true" />;
  }

  return (
    <Image
      src={src}
      alt=""
      width={28}
      height={28}
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}
