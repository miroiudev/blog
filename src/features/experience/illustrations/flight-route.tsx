import { cn } from "@miroiu.dev/utils/cn";

interface FlightRouteProps {
  className?: string;
}

export function FlightRoute({ className }: FlightRouteProps) {
  return (
    <svg viewBox="0 0 124 32" className={cn("overflow-visible", className)}>
      <path
        d="M1 16H123"
        strokeDasharray="4 4"
        strokeWidth={2}
        className="stroke-paper"
      />
      <path
        d="M47 13 43 5h4l7 8h6L54 1h5l11 12h7q8 3 0 6h-7L59 31h-5l6-12h-6l-7 8h-4l4-8Z"
        strokeWidth={8}
        strokeLinejoin="round"
        paintOrder="stroke fill"
        className={cn(
          "fill-yellow stroke-ink ease-[ease-out] motion-safe:transition-[translate] motion-safe:duration-350",
          "motion-safe:group-hover/ticket:translate-x-9.5 motion-safe:group-hover/ticket:duration-750 motion-safe:group-hover/ticket:ease-[ease-in-out]",
        )}
      />
    </svg>
  );
}
