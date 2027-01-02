import Link from "next/link";
import { PortraitImage } from "@miroiu.dev/components/ui/portrait-image";
import { AUTHOR_NAME } from "@miroiu.dev/constants/site";
import {
  PublishedDate,
  ReadTime,
} from "@miroiu.dev/features/blog/components/post-metadata";
import { COVERS } from "@miroiu.dev/features/blog/constants/covers";
import { TOPIC_BACKGROUNDS } from "@miroiu.dev/features/blog/constants/topics";
import type { Post } from "@miroiu.dev/features/blog/lib/posts";
import { cn } from "@miroiu.dev/utils/cn";

interface TitleProps {
  children: string;
}

function Title({ children }: TitleProps) {
  const words = children.split(" ");
  const lastWord = words.pop();

  return (
    <h1 className="mb-4.5 font-display text-[clamp(38px,10.6vw,65px)]/[0.98] font-extrabold tracking-[-0.055em] text-balance [word-spacing:0.04em] md:mb-6 md:text-[clamp(42px,6.1vw,80px)]/[0.98]">
      {words.join(" ")}{" "}
      <span className="relative isolate inline-block after:absolute after:inset-x-0 after:bottom-[1%] after:-z-1 after:h-[14%] after:-rotate-3 after:rounded-[100%_20%] after:bg-pink">
        {lastWord}
      </span>
    </h1>
  );
}

function Separator() {
  return (
    <b aria-hidden className="first-of-type:max-[561px]:hidden">
      ·
    </b>
  );
}

interface HeaderProps {
  post: Post;
}

export function Header({ post }: HeaderProps) {
  const { title, description, topic, cover } = post;
  const CoverIllustration = COVERS[cover];

  return (
    <header className="wrap-anywhere">
      <Title>{title}</Title>
      <p className="mb-5.75 text-[clamp(19px,2vw,21px)]/[1.38] tracking-tight text-pretty">
        {description}
      </p>

      <div className="relative flex flex-wrap items-center gap-1.75 text-[13px]/[1.4] font-[620] max-[561px]:grid max-[561px]:grid-cols-[auto_auto_1fr] max-[561px]:gap-y-1 max-[561px]:pl-11.75 max-[351px]:gap-x-1.25 max-[351px]:gap-y-0.75 max-[351px]:text-xs md:gap-2.75 md:text-[15px]/[1.4]">
        <Link
          href="/about"
          className="flex items-center gap-2 text-sm font-[850] decoration-pink decoration-3 underline-offset-4 hover:underline max-[561px]:col-span-full max-[561px]:justify-self-start md:gap-2.75 md:text-base"
        >
          <span className="grid size-9 place-items-end overflow-hidden rounded-full border-2 border-ink bg-yellow shadow-[2px_2px_0_var(--ink)] max-[561px]:absolute max-[561px]:top-1 max-[561px]:left-0 md:size-11.5">
            <PortraitImage
              alt=""
              sizes="46px"
              blurClassName="blur-[2px]"
              className="col-start-1 row-start-1 h-[96%] w-full object-cover"
            />
          </span>
          {AUTHOR_NAME}
        </Link>
        <span
          className={cn(
            "order-1 ml-auto rounded-[30px] border-2 border-ink px-2.75 py-0.5 text-[13px]/[1.4] font-extrabold max-[561px]:absolute max-[561px]:top-0 max-[561px]:right-0 max-[561px]:px-2.25 max-[561px]:py-px max-[561px]:text-xs/[1.4] md:px-3.5 md:py-0.75 md:text-sm/[1.4]",
            TOPIC_BACKGROUNDS[topic],
          )}
        >
          {topic}
        </span>
        <Separator />
        <PublishedDate date={post.publishedAt} />
        <Separator />
        <ReadTime minutes={post.readingMinutes} />
      </div>

      <div
        className={cn(
          "my-6 overflow-hidden rounded-[18px] border-[2.5px] border-ink shadow-[4px_4px_0_var(--ink)] md:mt-7.75 md:mb-10",
          TOPIC_BACKGROUNDS[topic],
        )}
      >
        <CoverIllustration className="w-full md:h-[clamp(260px,26vw,360px)]" />
      </div>
    </header>
  );
}
