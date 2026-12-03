import { filter, isFilled } from "@prismicio/client";

import { createClient } from "@/prismicio";
import type { FeaturedProject } from "@/types/selected-work";

const HOME_PROJECT_LIMIT = 3;

export async function getFeaturedProjects(): Promise<FeaturedProject[]> {
  const client = createClient();

  let projects;
  try {
    projects = await client.getAllByType("project", {
      fetchOptions: { next: { tags: ["prismic", "projects"] } },
      filters: [filter.at("my.project.featured", true)],
      orderings: [
        {
          field: "my.project.dispaly_order",
          direction: "asc",
        },
      ],
      limit: HOME_PROJECT_LIMIT,
    });
  } catch (error) {
    console.error("Failed to fetch featured projects from Prismic:", error);
    return [];
  }

  return projects
    .filter(
      (
        project,
      ): project is typeof project & {
        uid: string;
      } => Boolean(project.uid),
    )
    .map((project) => {
      const liveUrl =
        isFilled.link(project.data.live_url) &&
        "url" in project.data.live_url &&
        typeof project.data.live_url.url === "string"
          ? project.data.live_url.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
          : null;

      return {
        id: project.id,
        uid: project.uid,
        name: project.data.project_name ?? "",
        description: project.data.project_description ?? "",
        thumbnail: project.data.card_thumnail?.url
          ? project.data.card_thumnail
          : project.data.hero_banner,
        industry: project.data.industry ?? null,
        role: project.data.role ?? null,
        status: project.data.status ?? null,
        clientType: project.data.client_type ?? null,
        duration: project.data.duration ?? null,
        liveUrl,
      };
    });
}
