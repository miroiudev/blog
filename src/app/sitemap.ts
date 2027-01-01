import type { MetadataRoute } from "next";
import { SITE_URL } from "@miroiu.dev/constants/site";
import { getPosts } from "@miroiu.dev/features/blog/lib/posts";
import { getPostUrl } from "@miroiu.dev/features/blog/lib/post-url";

const PAGES = ["", "/experience", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...getPosts().map(({ slug, updatedAt }) => ({
      url: getPostUrl(slug),
      lastModified: updatedAt,
    })),
  ];
}
