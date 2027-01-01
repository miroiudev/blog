import { cn } from "@miroiu.dev/utils/cn";

interface AlarmClockProps {
  className?: string;
}

export function AlarmClock({ className }: AlarmClockProps) {
  return (
    <svg
      viewBox="0 0 112 112"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="alarm-clock">
        <path
          d="m22 103 12-22m56 22L78 81M33 36 22 21m57 15 12-15M56 23V12m-7 0h14"
          strokeWidth={6}
        />
        <path
          d="M8 35C-1 16 24 0 38 15ZM74 15C88 0 113 16 104 35Z"
          className="fill-pink"
        />
        <circle cx="58" cy="63" r="41" className="fill-current" />
        <circle cx="56" cy="59" r="41" className="fill-yellow" />
        <circle cx="56" cy="59" r="32" className="fill-surface" />
        <path d="M56 34v16l13-8" strokeWidth={4.5} />
        <circle cx="56" cy="50" r="3" className="fill-pink" />
        <path d="M42 60v5m28-5v5m-20 5q6 8 12 0" strokeWidth={4} />
        <path stroke="#ff78ac" d="M36 69h5m30 0h5" />
      </g>
      <path d="M6 48 2 58m104-10 4 10M41 6l-3-4m33 4 3-4" />
    </svg>
  );
}
