import { Button } from "@miroiu.dev/components/ui/button";
import { ArrowDownIcon } from "@miroiu.dev/features/blog/illustrations/arrow-down-icon";
import { CaughtUpIcon } from "@miroiu.dev/features/blog/illustrations/caught-up-icon";
import { PagePal } from "@miroiu.dev/features/blog/illustrations/page-pal";
import { cn } from "@miroiu.dev/utils/cn";

const TAPERED_LINE =
  "h-0.75 max-w-45 flex-1 bg-current [clip-path:polygon(0_45%,96%_0,100%_20%,100%_80%,96%_100%,0_60%)]";

interface PaginationProps {
  visibleCount: number;
  totalCount: number;
  onLoadMore: () => void;
}

export function Pagination({
  visibleCount,
  totalCount,
  onLoadMore,
}: PaginationProps) {
  const isComplete = visibleCount === totalCount;

  return (
    <div className="mt-11.5 text-center [overflow-anchor:none]">
      <div className="group/stack relative mx-auto grid w-fit justify-items-center pt-12.75">
        <PagePal
          isHappy={isComplete}
          className="pointer-events-none absolute top-0 w-34 origin-[50%_90%] motion-safe:transition-[translate,rotate] motion-safe:duration-240 motion-safe:ease-[cubic-bezier(.2,.8,.3,1.5)] motion-safe:group-has-[button:hover]/stack:-translate-y-1.25 motion-safe:group-has-[button:hover]/stack:rotate-5"
        />
        {isComplete ? (
          <p className="relative flex items-center gap-3 pt-5 text-lg/normal font-[850]">
            <CaughtUpIcon className="w-6.5" />
            You’re all caught up!
          </p>
        ) : (
          <Button
            onClick={onLoadMore}
            aria-describedby="post-count"
            className="group gap-3 text-lg/normal"
          >
            Load more posts
            <ArrowDownIcon className="size-[1.15em] motion-safe:transition-[translate] motion-safe:duration-240 motion-safe:group-hover:translate-y-0.75" />
          </Button>
        )}
      </div>

      <div className="mx-auto mt-6.5 flex w-[94%] items-center justify-center gap-3.5 text-sm/normal font-bold whitespace-nowrap tabular-nums">
        <span aria-hidden className={TAPERED_LINE} />
        <span
          aria-hidden
          className="h-3 w-26 overflow-hidden rounded-[20px] border-2 border-ink bg-white"
        >
          <span
            className={cn(
              "relative block h-full overflow-hidden before:absolute before:-inset-x-3 before:inset-y-0 before:skew-x-[-35deg] before:bg-[repeating-linear-gradient(90deg,transparent_0_6px,#19181638_6px_8px)]",
              isComplete
                ? "bg-mint"
                : "border-r-2 border-ink bg-pink motion-safe:before:animate-archive-stripes",
            )}
            style={{ width: `${(100 * visibleCount) / totalCount}%` }}
          />
        </span>
        <span id="post-count" role="status">
          {visibleCount} of {totalCount} posts
        </span>
        <span aria-hidden className={cn(TAPERED_LINE, "rotate-180")} />
      </div>
    </div>
  );
}
