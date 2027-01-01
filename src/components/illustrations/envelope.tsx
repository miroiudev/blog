import { cn } from "@miroiu.dev/utils/cn";

interface EnvelopeProps {
  className?: string;
}

export function Envelope({ className }: EnvelopeProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("fill-paper stroke-current", className)}
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="4"
        y="9"
        width="27"
        height="20"
        rx="3"
        className="fill-current stroke-none"
      />
      <rect x="2" y="7" width="27" height="20" rx="3" className="fill-purple" />
      <path d="M3 9 14 0Q15.5 -1 17 0L28 9" className="envelope-flap-open" />
      <g className="envelope-letter">
        <rect
          x="5"
          y="10"
          width="21"
          height="15"
          rx="2"
          className="fill-pink"
        />
        <path d="M10 15h11m-11 4h6" strokeWidth={1.8} />
      </g>
      <path d="M2 9 15.5 19 29 9V24Q29 27 26 27H5Q2 27 2 24Z" />
      <path d="M3 26 12.5 17M28 26 18.5 17" />
      <path
        d="M2.5 9Q3 7 5 7H26Q28 7 28.5 9L17 19Q15.5 20 14 19Z"
        className="envelope-flap"
      />
    </svg>
  );
}
