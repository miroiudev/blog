import Link from "next/link";
import {
  TOPIC_BACKGROUNDS,
  TOPICS,
  type Topic,
} from "@miroiu.dev/features/blog/constants/topics";
import { getTopicPath } from "@miroiu.dev/features/blog/lib/topic-url";
import { cn } from "@miroiu.dev/utils/cn";

const HOVER_TINTS: Record<Topic, string> = {
  Code: "[--tint:var(--purple)]",
  Design: "[--tint:var(--pink)]",
  Life: "[--tint:var(--yellow)]",
};

interface TopicLinkProps {
  topic: Topic | null;
  isSelected: boolean;
  isDisabled: boolean;
}

function TopicLink({ topic, isSelected, isDisabled }: TopicLinkProps) {
  const isHighlightable = !isSelected && !isDisabled;
  const linkProps = {
    "aria-current": isSelected || undefined,
    className: cn(
      "inline-flex items-center justify-center gap-1.5 rounded-[30px] border-2 border-ink bg-surface px-3.25 py-1.5 text-[13px] font-[750] max-[360px]:gap-1.25 max-[360px]:px-2.25 md:gap-1.25 md:px-3 md:py-1.75 md:text-[15px] lg:gap-1.75 lg:px-4.5 touch:min-h-11 touch:min-w-11",
      "motion-safe:transition-[background-color] motion-safe:duration-160",
      topic ? HOVER_TINTS[topic] : "[--tint:var(--pink)]",
      isSelected &&
        "bg-ink text-white forced-colors:border-dashed forced-colors:underline",
      isHighlightable &&
        "hover:bg-[color-mix(in_srgb,var(--tint)_22%,var(--surface))]",
    ),
  };
  const label = (
    <>
      {topic && (
        <span
          aria-hidden
          className={cn(
            "box-content size-2.25 shrink-0 rounded-full border-[1.5px] border-ink",
            TOPIC_BACKGROUNDS[topic],
          )}
        />
      )}
      {topic ?? "All"}
    </>
  );

  if (isDisabled) {
    return (
      <a role="link" aria-disabled {...linkProps}>
        {label}
      </a>
    );
  }

  return (
    <Link href={getTopicPath(topic)} replace scroll={false} {...linkProps}>
      {label}
    </Link>
  );
}

interface TopicFiltersProps {
  selectedTopic: Topic | null;
  isDisabled: boolean;
}

export function TopicFilters({ selectedTopic, isDisabled }: TopicFiltersProps) {
  return (
    <nav
      aria-label="Post topics"
      className={cn(
        "flex w-full flex-wrap items-center gap-2 max-[360px]:gap-1.25 md:w-auto md:gap-1.5 lg:gap-2.5",
        isDisabled && "pointer-events-none opacity-45",
      )}
    >
      {[null, ...TOPICS].map((topic) => (
        <TopicLink
          key={topic}
          topic={topic}
          isSelected={topic === selectedTopic}
          isDisabled={isDisabled}
        />
      ))}
    </nav>
  );
}
