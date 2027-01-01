import { cn } from "@miroiu.dev/utils/cn";

interface HeadlineSparklesProps {
  className?: string;
}

export function HeadlineSparkles({ className }: HeadlineSparklesProps) {
  return (
    <svg
      viewBox="0 0 82 90"
      aria-hidden
      className={cn("stroke-current", className)}
      strokeWidth={4}
      strokeLinejoin="round"
    >
      <path
        d="M30 3Q32 31 58 34Q33 37 30 65Q26 37 3 34Q27 31 30 3Z"
        className="fill-yellow"
      />
      <path
        d="M63 48Q65 64 79 67Q65 69 63 86Q60 69 46 67Q60 64 63 48Z"
        className="fill-purple"
      />
    </svg>
  );
}
