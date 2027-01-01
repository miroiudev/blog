import { cn } from "@miroiu.dev/utils/cn";

interface HeadlineUnderlineProps {
  className?: string;
}

export function HeadlineUnderline({ className }: HeadlineUnderlineProps) {
  return (
    <svg
      viewBox="0 0 337 30"
      aria-hidden
      className={cn("fill-none", className)}
      stroke="#ffce32"
      strokeWidth={9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 17Q130 -3 330 10Q170 8 58 24" />
    </svg>
  );
}
