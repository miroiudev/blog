import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@miroiu.dev/components/seo/json-ld";
import { AUTHOR_NAME, SITE_NAME, SITE_URL } from "@miroiu.dev/constants/site";
import { Header } from "@miroiu.dev/features/post/components/header";
import { Closing } from "@miroiu.dev/features/post/components/closing";
import { ReadingProgress } from "@miroiu.dev/features/post/components/reading-progress";
import { createPostJsonLd } from "@miroiu.dev/features/blog/lib/blog-json-ld";
import {
  getPostPath,
  getPostUrl,
} from "@miroiu.dev/features/blog/lib/post-url";
import { getPostParams } from "@miroiu.dev/features/blog/lib/post-params";
import { getPost } from "@miroiu.dev/features/blog/lib/posts";

export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return getPostParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/post/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { title, description, topic, publishedAt, updatedAt } = post;
  const path = getPostPath(slug);

  return {
    title,
    description,
    authors: [{ name: AUTHOR_NAME, url: `${SITE_URL}/about` }],
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/rss.xml" },
    },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      publishedTime: publishedAt,
      modifiedTime: updatedAt,
      authors: [AUTHOR_NAME],
      section: topic,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PostPage({ params }: PageProps<"/post/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { Content, title } = post;

  return (
    <div>
      <JsonLd data={createPostJsonLd(post)} />
      <article className="post-container">
        <Header post={post} />
        <ReadingProgress>
          <div className="prose prose-post">
            <Content />
          </div>
        </ReadingProgress>
      </article>
      <Closing title={title} url={getPostUrl(slug)} />
    </div>
  );
}
