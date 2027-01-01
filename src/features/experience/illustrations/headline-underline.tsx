import { cn } from "@miroiu.dev/utils/cn";

interface HeadlineUnderlineProps {
  className?: string;
}

export function HeadlineUnderline({ className }: HeadlineUnderlineProps) {
  return (
    <svg
      viewBox="0 0 500 26"
      aria-hidden
      className={cn("fill-none stroke-pink", className)}
      strokeWidth={9}
      strokeLinecap="round"
    >
      <path d="M6 19Q203 -2 494 10Q370 8 143 21" />
    </svg>
  );
}
