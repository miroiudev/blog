import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { SocialCover } from "@miroiu.dev/features/post/components/social-cover";
import { getPostParams } from "@miroiu.dev/features/blog/lib/post-params";
import { getPost } from "@miroiu.dev/features/blog/lib/posts";
import { loadGoogleFont } from "@miroiu.dev/features/post/lib/load-google-font";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Illustrated cover with the post title";

const logo = await readFile(
  join(process.cwd(), "src/assets/images/miroiu-dev.svg"),
  "base64",
);

export function generateStaticParams() {
  return getPostParams();
}

interface ImageProps {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: ImageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const [bricolage, dmSans] = await Promise.all([
    loadGoogleFont("Bricolage Grotesque", 800),
    loadGoogleFont("DM Sans", 800),
  ]);

  return new ImageResponse(
    <SocialCover post={post} logoSrc={`data:image/svg+xml;base64,${logo}`} />,
    {
      ...size,
      fonts: [
        { name: "Bricolage Grotesque", data: bricolage, weight: 800 },
        { name: "DM Sans", data: dmSans, weight: 800 },
      ],
    },
  );
}
