import type { Metadata } from "next";

import ProjectsGrid from "@/components/projects/listing/ProjectsGrid";
import ProjectsHero from "@/components/projects/listing/ProjectsHero";

import JsonLdScript from "@/components/shared/JsonLdScript";
import { buildProjectsListingJsonLd } from "@/lib/seo/jsonLd";
import { createClient } from "@/prismicio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore full-stack projects, SaaS platforms, dashboards, mobile apps, and software architecture case studies by Sattar Web Studio.",
  alternates: {
    canonical: "/projects",
  },
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const client = createClient();

  const projects = await client.getAllByType("project", {
    fetchOptions: { next: { tags: ["prismic", "projects"] } },
    orderings: [
      {
        field: "my.project.dispaly_order",
        direction: "asc",
      },
    ],
  });

  return (
    <>
      <JsonLdScript data={buildProjectsListingJsonLd(projects)} />
      <ProjectsHero />
      <ProjectsGrid projects={projects} />
    </>
  );
}
