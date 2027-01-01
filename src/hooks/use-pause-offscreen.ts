import { useEffect, type RefObject } from "react";

const RESUME_MARGIN = "64px";

export function usePauseOffscreen(ref: RefObject<Element | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isOnscreen = entries.at(-1)?.isIntersecting;
        element.toggleAttribute("data-offscreen", !isOnscreen);
      },
      { rootMargin: RESUME_MARGIN },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);
}
