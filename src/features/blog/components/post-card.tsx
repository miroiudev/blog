import Link from "next/link";
import type { ReactNode } from "react";
import {
  COVERS,
  type Cover as CoverName,
} from "@miroiu.dev/features/blog/constants/covers";
import {
  TOPIC_BACKGROUNDS,
  type Topic as TopicName,
} from "@miroiu.dev/features/blog/constants/topics";
import { cn } from "@miroiu.dev/utils/cn";

interface SlotProps {
  children: ReactNode;
}

interface RootProps extends SlotProps {
  href: string;
}

export function Root({ href, children }: RootProps) {
  return (
    <Link
      href={href}
      className={cn(
        "relative flex scroll-mt-8 flex-col rounded-[19px] border-[2.5px] border-ink bg-surface shadow-[4px_4px_0_var(--ink)]",
        "motion-safe:transition-[translate,box-shadow] motion-safe:duration-160 motion-safe:ease-[ease]",
        "motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.75 motion-safe:hover:shadow-[6px_7px_0_var(--ink)]",
        "motion-safe:active:translate-0.75 motion-safe:active:shadow-none",
        "hover:after:absolute hover:after:-inset-1.75 hover:after:rounded-[inherit]",
      )}
    >
      {children}
    </Link>
  );
}

interface CoverProps {
  name: CoverName;
  topic: TopicName;
}

export function Cover({ name, topic }: CoverProps) {
  const CoverIllustration = COVERS[name];

  return (
    <div
      className={cn(
        "overflow-hidden rounded-t-2xl border-b-[2.5px] border-ink",
        TOPIC_BACKGROUNDS[topic],
      )}
    >
      <CoverIllustration className="w-full" />
    </div>
  );
}

export function Content({ children }: SlotProps) {
  return <div className="flex flex-1 flex-col p-5.75">{children}</div>;
}

interface TopicProps {
  name: TopicName;
}

export function Topic({ name }: TopicProps) {
  return (
    <span
      className={cn(
        "mb-4 self-start rounded-[30px] border-[1.7px] px-2.75 py-0.5 text-[13px] font-extrabold",
        TOPIC_BACKGROUNDS[name],
      )}
    >
      {name}
    </span>
  );
}

export function Title({ children }: SlotProps) {
  return (
    <h3 className="font-display text-[29px]/[1.12] font-extrabold tracking-[-0.04em] text-balance">
      {children}
    </h3>
  );
}

export function Excerpt({ children }: SlotProps) {
  return <p className="mt-3 text-base">{children}</p>;
}

export function Metadata({ children }: SlotProps) {
  return (
    <div className="mt-auto flex justify-between pt-6 text-sm/normal font-[550]">
      {children}
    </div>
  );
}
