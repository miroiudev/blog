"use client";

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
      <svg
        viewBox="0 0 36 36"
        aria-hidden
        className="w-[55%]"
        fill="none"
        stroke="currentColor"
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 31V5M5 18 18 5l13 13" />
      </svg>
    </button>
  );
}
