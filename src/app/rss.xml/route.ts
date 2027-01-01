import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@miroiu.dev/constants/site";
import { getPosts, type Post } from "@miroiu.dev/features/blog/lib/posts";
import { getPostUrl } from "@miroiu.dev/features/blog/lib/post-url";

const XML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
};

function escapeXml(value: string) {
  return value.replace(/[&<>]/g, (character) => XML_ENTITIES[character]);
}

function createItem({ slug, title, description, topic, publishedAt }: Post) {
  const url = getPostUrl(slug);

  return `<item>
<title>${escapeXml(title)}</title>
<link>${url}</link>
<guid>${url}</guid>
<description>${escapeXml(description)}</description>
<category>${topic}</category>
<pubDate>${new Date(publishedAt).toUTCString()}</pubDate>
</item>`;
}

export function GET() {
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${SITE_NAME}</title>
<link>${SITE_URL}</link>
<atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
<description>${SITE_DESCRIPTION}</description>
<language>en</language>
${getPosts().map(createItem).join("\n")}
</channel>
</rss>`;

  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
