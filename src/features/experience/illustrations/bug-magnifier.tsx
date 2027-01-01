import { cn } from "@miroiu.dev/utils/cn";

interface BugMagnifierProps {
  className?: string;
}

export function BugMagnifier({ className }: BugMagnifierProps) {
  return (
    <svg
      viewBox="0 0 112 112"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-6 50 50)">
        <rect
          x="8"
          y="14"
          width="76"
          height="78"
          rx="9"
          className="fill-purple"
        />
        <path d="m17 26 6 5-6 5m13-4h24M17 49h21M17 59h14M17 69h19m-19 10h32" />
      </g>
      <g className="work-note-part bug-magnifier">
        <path d="m76 73 24 25" strokeWidth={18} />
        <path d="m76 73 24 25" strokeWidth={11} className="stroke-yellow" />
        <circle cx="61" cy="51" r="35" className="fill-mint" />
        <circle cx="61" cy="51" r="28" className="fill-surface" />
        <g transform="rotate(-20 61 51)">
          <path d="m56 40-6-7m16 7 6-7M52 51l-9-6m9 12-10 4m28-10 9-6m-9 12 10 4m-24 2-6 6m16-6 6 6" />
          <rect
            x="50"
            y="38"
            width="22"
            height="28"
            rx="11"
            className="fill-pink"
          />
          <path d="M51 49h20M61 49v16" />
        </g>
      </g>
      <path d="m90 15 6-9m3 17 10-4" />
    </svg>
  );
}
