"use client";

import { ArrowUpIcon } from "@miroiu.dev/components/illustrations/arrow-up-icon";
import { cn } from "@miroiu.dev/utils/cn";
import { prefersReducedMotion } from "@miroiu.dev/utils/prefers-reduced-motion";

function scrollToTop() {
  const reduceMotion = prefersReducedMotion();

  document.getElementById("home-link")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
}

interface BackToTopProps {
  className?: string;
}

export function BackToTop({ className }: BackToTopProps) {
  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollToTop}
      className={cn(
        "relative grid aspect-square w-13 shrink-0 place-items-center rounded-full border-3 border-ink bg-yellow text-ink shadow-[3px_4px_0_var(--paper)] md:w-[clamp(58px,5.6vw,80px)]",
        "motion-safe:transition-[translate,box-shadow] motion-safe:duration-180 motion-safe:ease-[ease]",
        "motion-safe:hover:-translate-0.5 motion-safe:hover:shadow-[5px_6px_0_var(--paper)]",
        "motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.75 motion-safe:active:shadow-[1px_1px_0_var(--paper)]",
        "hover:after:absolute hover:after:-inset-1.75 hover:after:rounded-[inherit]",
        className,
      )}
    >
      <ArrowUpIcon className="w-[55%]" />
    </button>
  );
}
