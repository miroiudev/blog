import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@miroiu.dev/utils/prefers-reduced-motion";

function scrollToCard(card: HTMLElement) {
  card.focus({ preventScroll: true });
  card.scrollIntoView({
    block: "start",
    behavior: prefersReducedMotion() ? "instant" : "smooth",
  });
}

export function useScrollToNewPosts(visibleCount: number) {
  const gridRef = useRef<HTMLDivElement>(null);
  const firstNewPostRef = useRef<number>(null);

  useEffect(() => {
    const grid = gridRef.current;
    const firstNewPost = firstNewPostRef.current;
    if (!grid || firstNewPost === null) return;

    firstNewPostRef.current = null;
    const card = grid.children[firstNewPost];
    if (card instanceof HTMLElement) scrollToCard(card);
  }, [visibleCount]);

  function scrollToNewPosts() {
    firstNewPostRef.current = visibleCount;
  }

  return { gridRef, scrollToNewPosts };
}
