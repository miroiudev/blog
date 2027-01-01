import type { ComponentProps } from "react";
import { cn } from "@miroiu.dev/utils/cn";

interface ExternalLinkProps extends ComponentProps<"a"> {
  underline?: "always" | "hover";
}

export function ExternalArrow() {
  return (
    <span
      aria-hidden
      className="inline-block ease-[ease-out] motion-safe:transition-[translate] motion-safe:duration-180 motion-safe:group-hover/link:translate-x-0.75 motion-safe:group-hover/link:-translate-y-0.75 motion-safe:group-focus-visible/link:translate-x-0.75 motion-safe:group-focus-visible/link:-translate-y-0.75"
    >
      ↗
    </span>
  );
}

export function ExternalLink({
  underline = "always",
  className,
  children,
  ...props
}: ExternalLinkProps) {
  return (
    <a className={cn("group/link font-[850]", className)} {...props}>
      <span
        className={cn(
          "decoration-[max(2px,0.065em)] underline-offset-[0.18em]",
          underline === "always"
            ? "underline"
            : "group-hover/link:underline group-focus-visible/link:underline",
        )}
      >
        {children}
      </span>
      &nbsp;
      <ExternalArrow />
    </a>
  );
}
