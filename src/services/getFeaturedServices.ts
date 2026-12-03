import { filter } from "@prismicio/client";

import { createClient } from "@/prismicio";
import type { FeaturedService } from "@/types/home/featured-service";

const HOME_SERVICE_LIMIT = 8;

export async function getFeaturedServices(): Promise<FeaturedService[]> {
  const client = createClient();

  let services;
  try {
    services = await client.getAllByType("service", {
      fetchOptions: { next: { tags: ["prismic", "services"] } },
      filters: [filter.at("my.service.featured", true)],
      orderings: [
        {
          field: "my.service.display_order",
          direction: "asc",
        },
      ],
    });
  } catch (error) {
    console.error("Failed to fetch featured services from Prismic:", error);
    return [];
  }

  return services
    .filter((service) => Boolean(service.uid))
    .slice(0, HOME_SERVICE_LIMIT)
    .map((service) => {
      const technologies = Array.from(
        new Set(
          service.data.technologies.flatMap((item) =>
            item.technology
              ? item.technology
                  .split(/[\r\n,]+/)
                  .map((t) => t.trim())
                  .filter(Boolean)
              : [],
          ),
        ),
      ).slice(0, 4);

      return {
        id: service.id,
        uid: service.uid!,
        name: service.data.service_name ?? "",
        description: service.data.short_description ?? "",
        image: service.data.card_image?.url
          ? service.data.card_image
          : service.data.hero_image,
        timeline: service.data.typical_timeline ?? null,
        deliveryModel: service.data.delivery_model ?? null,
        startingPrice: service.data.starting_price ?? null,
        technologies,
      };
    });
}
