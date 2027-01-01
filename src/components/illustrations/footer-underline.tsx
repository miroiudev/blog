import { cn } from "@miroiu.dev/utils/cn";

interface FooterUnderlineProps {
  className?: string;
}

export function FooterUnderline({ className }: FooterUnderlineProps) {
  return (
    <svg
      viewBox="0 0 300 18"
      aria-hidden
      className={cn("fill-none stroke-yellow", className)}
      strokeWidth={6}
      strokeLinecap="round"
    >
      <path d="M4 13Q126 0 296 6Q197 5 77 15" />
    </svg>
  );
}
