import type { Metadata } from "next";

import BlogCTA from "@/components/blog/listing/BlogCTA";
import BlogGrid from "@/components/blog/listing/BlogGrid";
import BlogHero from "@/components/blog/listing/BlogHero";
import FeaturedPost from "@/components/blog/listing/FeaturedPost";

import JsonLdScript from "@/components/shared/JsonLdScript";
import { buildBlogListingJsonLd } from "@/lib/seo/jsonLd";
import { createClient } from "@/prismicio";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical engineering articles on Next.js, React, Node.js, databases, system architecture, and production software delivery.",
  alternates: {
    canonical: "/blog",
  },
};

export const revalidate = 60;

export default async function BlogPage() {
  const client = createClient();

  const posts = await client.getAllByType("blog_post", {
    fetchOptions: { next: { tags: ["prismic", "blog_posts"] } },
    orderings: [
      {
        field: "document.first_publication_date",
        direction: "desc",
      },
    ],
  });

  const featuredPost =
    posts.find((post) => post.data.featured) ?? posts[0] ?? null;

  return (
    <>
      <JsonLdScript data={buildBlogListingJsonLd(posts)} />
      <BlogHero />

      {featuredPost && <FeaturedPost post={featuredPost} />}

      <BlogGrid posts={posts} />

      <BlogCTA />
    </>
  );
}
