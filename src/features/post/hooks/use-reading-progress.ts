import { useEffect, useRef } from "react";

export function useReadingProgress() {
  const contentRef = useRef<HTMLDivElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    function updateMeter() {
      frame = 0;
      if (!contentRef.current || !meterRef.current) return;

      const { scrollY, innerHeight } = window;
      const { bottom } = contentRef.current.getBoundingClientRect();
      const distance = Math.max(1, scrollY + bottom - innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / distance));
      const isReading = scrollY > 0 && bottom > 0;

      meterRef.current.style.opacity = isReading ? "1" : "0";
      meterRef.current.style.setProperty("--progress", String(progress));
    }

    function queueUpdate() {
      frame ||= requestAnimationFrame(updateMeter);
    }

    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, []);

  return { contentRef, meterRef };
}
