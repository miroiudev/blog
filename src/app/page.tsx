import type { Metadata } from "next";
import { JsonLd } from "@miroiu.dev/components/seo/json-ld";
import { SITE_DESCRIPTION } from "@miroiu.dev/constants/site";
import { Archive } from "@miroiu.dev/features/blog/components/archive";
import { Masthead } from "@miroiu.dev/features/blog/components/masthead";
import { createBlogJsonLd } from "@miroiu.dev/features/blog/lib/blog-json-ld";
import { getPosts } from "@miroiu.dev/features/blog/lib/posts";
import { parseTopic } from "@miroiu.dev/features/blog/lib/topic-url";

export const instant = false;

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/rss.xml" },
  },
};

export default async function BlogPage({ searchParams }: PageProps<"/">) {
  const { category } = await searchParams;
  const topic = parseTopic(category);
  const data = createBlogJsonLd(getPosts());

  return (
    <div className="page-container flex flex-1 flex-col">
      <JsonLd data={data} />
      <Masthead />
      <Archive topic={topic} />
    </div>
  );
}
