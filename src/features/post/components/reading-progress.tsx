"use client";

import type { ReactNode } from "react";
import { useReadingProgress } from "@miroiu.dev/features/post/hooks/use-reading-progress";

interface ReadingProgressProps {
  children: ReactNode;
}

export function ReadingProgress({ children }: ReadingProgressProps) {
  const { contentRef, meterRef } = useReadingProgress();

  return (
    <>
      <div
        ref={meterRef}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-10 h-1.5 opacity-0 print:hidden"
      >
        <div className="h-full origin-left scale-x-(--progress,0) border-[1.5px] border-ink bg-yellow bg-[repeating-linear-gradient(115deg,transparent_0_8px,#19181624_8px_11px)] forced-colors:bg-[Highlight]" />
      </div>
      <div ref={contentRef}>{children}</div>
    </>
  );
}
