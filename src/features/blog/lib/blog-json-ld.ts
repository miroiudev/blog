import {
  AUTHOR_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@miroiu.dev/constants/site";
import { getPostUrl } from "./post-url";
import type { Post } from "./posts";

export const AUTHOR_JSON_LD = {
  "@type": "Person",
  "@id": `${SITE_URL}/#author`,
  name: AUTHOR_NAME,
  url: `${SITE_URL}/about`,
  jobTitle: "Fullstack Developer",
};

export function createBlogJsonLd(posts: Post[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/#blog`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    inLanguage: "en",
    author: AUTHOR_JSON_LD,
    blogPost: posts.map(({ slug, title, publishedAt }) => ({
      "@type": "BlogPosting",
      headline: title,
      url: getPostUrl(slug),
      datePublished: publishedAt,
    })),
  };
}

export function createPostJsonLd(post: Post) {
  const url = getPostUrl(post.slug);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.topic,
    timeRequired: `PT${post.readingMinutes}M`,
    inLanguage: "en",
    author: AUTHOR_JSON_LD,
    isPartOf: { "@id": `${SITE_URL}/#blog` },
  };
}
