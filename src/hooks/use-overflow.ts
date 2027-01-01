import { useEffect, useRef, useState } from "react";

export function useOverflow<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver(() =>
      setIsOverflowing(element.scrollWidth > element.clientWidth + 1),
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { ref, isOverflowing };
}
