/* eslint-disable @next/next/no-img-element */
import { AUTHOR_NAME } from "@miroiu.dev/constants/site";
import { fitTitleSize } from "@miroiu.dev/features/post/lib/fit-title-size";
import { COVERS } from "@miroiu.dev/features/blog/constants/covers";
import type { Topic } from "@miroiu.dev/features/blog/constants/topics";
import type { Post } from "@miroiu.dev/features/blog/lib/posts";

const INK = "#191816";
const PAPER = "#fffaf1";
const TITLE_AREA = { width: 590, height: 328 };

const TOPIC_COLORS: Record<Topic, string> = {
  Code: "#b6a4ff",
  Design: "#ff96c9",
  Life: "#ffda50",
};

interface SocialCoverProps {
  post: Post;
  logoSrc: string;
}

export function SocialCover({ post, logoSrc }: SocialCoverProps) {
  const { title, topic, cover } = post;
  const CoverIllustration = COVERS[cover];

  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        border: `6px solid ${INK}`,
        background: TOPIC_COLORS[topic],
        color: INK,
        fontFamily: "DM Sans",
      }}
    >
      <img
        src={logoSrc}
        alt=""
        width={275}
        height={65}
        style={{ position: "absolute", left: 62, top: 49 }}
      />
      <div
        style={{
          position: "absolute",
          left: 950,
          top: 58,
          width: 176,
          height: 60,
          borderRadius: 30,
          background: INK,
          transform: "rotate(5deg)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 946,
          top: 53,
          width: 176,
          height: 60,
          padding: 4,
          borderRadius: 30,
          background: INK,
          transform: "rotate(5deg)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 26,
            background: PAPER,
            fontSize: 30,
          }}
        >
          {topic}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 62,
          top: 160,
          width: TITLE_AREA.width,
          fontFamily: "Bricolage Grotesque",
          fontSize: fitTitleSize(title, TITLE_AREA),
          letterSpacing: "-0.03em",
          lineHeight: 1,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 704,
          top: 214,
          width: 400,
          height: 200,
          transform: "rotate(-5deg) scale(1.35)",
        }}
      >
        <CoverIllustration />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          position: "absolute",
          left: 64,
          top: 522,
          fontSize: 32,
          letterSpacing: "-0.025em",
        }}
      >
        <div
          style={{ width: 64, height: 6, borderRadius: 3, background: INK }}
        />
        {AUTHOR_NAME}
      </div>
    </div>
  );
}
