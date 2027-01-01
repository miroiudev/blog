"use client";

import { useOverflow } from "@miroiu.dev/hooks/use-overflow";

interface CodeScrollerProps {
  html: string;
}

export function CodeScroller({ html }: CodeScrollerProps) {
  const { ref, isOverflowing } = useOverflow<HTMLPreElement>();

  return (
    <>
      <pre
        ref={ref}
        tabIndex={isOverflowing ? 0 : undefined}
        className="overflow-x-auto bg-ink p-3.5 font-mono text-[13px]/[1.75] font-medium wrap-normal whitespace-pre text-paper tab-2 focus-visible:-outline-offset-5 md:p-5.5 md:text-[15px]/[1.75]"
      >
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
      {isOverflowing && (
        <span className="block border-t-2 border-ink bg-paper px-3.5 py-2 text-[13px]/normal font-[650]">
          Scroll sideways to see the full code ↔
        </span>
      )}
    </>
  );
}
