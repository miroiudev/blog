"use client";

import type { ReactNode } from "react";
import { useLoadMore } from "@miroiu.dev/features/blog/hooks/use-load-more";
import { useScrollToNewPosts } from "@miroiu.dev/features/blog/hooks/use-scroll-to-new-posts";
import { Pagination } from "./pagination";

interface PostGridProps {
  cards: ReactNode[];
}

export function PostGrid({ cards }: PostGridProps) {
  const { visibleItems, hasBatches, loadMore } = useLoadMore(cards);
  const { gridRef, scrollToNewPosts } = useScrollToNewPosts(
    visibleItems.length,
  );

  return (
    <>
      <div
        ref={gridRef}
        className="mt-heading grid gap-6 md:grid-cols-2 md:gap-x-6.5 md:gap-y-8 lg:grid-cols-3"
      >
        {visibleItems}
      </div>
      {hasBatches && (
        <Pagination
          visibleCount={visibleItems.length}
          totalCount={cards.length}
          onLoadMore={() => {
            scrollToNewPosts();
            loadMore();
          }}
        />
      )}
    </>
  );
}
