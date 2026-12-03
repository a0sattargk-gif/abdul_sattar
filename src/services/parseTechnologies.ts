import type { ServiceDocument } from "../../prismicio-types";

/**
 * Normalizes Prismic technology entries into individual trimmed skill labels,
 * supporting separate repeatable rows as well as comma-, newline-, pipe-, or
 * bullet-delimited strings.
 */
export function parseServiceTechnologies(
  technologies: ServiceDocument["data"]["technologies"] | null | undefined,
): string[] {
  if (!technologies || technologies.length === 0) {
    return [];
  }

  return Array.from(
    new Set(
      technologies.flatMap((item) =>
        item.technology
          ? item.technology
              .split(/[\r\n,;|•]+/)
              .map((entry) => entry.replace(/^[-*]\s*/, "").trim())
              .filter(Boolean)
          : [],
      ),
    ),
  );
}
