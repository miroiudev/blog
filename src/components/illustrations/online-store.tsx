import { cn } from "@miroiu.dev/utils/cn";

interface OnlineStoreProps {
  className?: string;
}

export function OnlineStore({ className }: OnlineStoreProps) {
  return (
    <svg
      viewBox="0 0 260 180"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-5 128 90)">
        <rect
          x="50"
          y="32"
          width="158"
          height="124"
          rx="12"
          className="fill-current"
        />
        <rect
          x="45"
          y="27"
          width="158"
          height="124"
          rx="12"
          className="fill-paper"
        />
        <path
          d="M45 51V39q0-12 12-12h134q12 0 12 12v12Z"
          className="fill-mint"
        />
        <path d="M57 39h1m10 0h1m10 0h1" strokeWidth={5} />
        <path
          d="M45 51h158l10 26q0 24-36 11-17 13-35 0-18 13-36 0-18 13-35 0-36 13-36-11Z"
          className="fill-white"
        />
        <path
          d="M45 51h32l-6 26a18 17 0 0 1-36 0ZM109 51h30l3 26a18 17 0 0 1-36 0ZM171 51h32l10 26a18 17 0 0 1-36 0Z"
          className="fill-pink"
        />
        <path d="M35 77h178M58 108h48m-48 12h32" />
        <rect
          x="58"
          y="131"
          width="34"
          height="9"
          rx="4"
          className="fill-yellow"
        />
      </g>
      <g className="shopping-bag">
        <path d="M158 122v-14a14 14 0 0 1 28 0v14" strokeWidth={5} />
        <path d="M139 113h67l7 52h-81Z" className="fill-current" />
        <path d="M135 110h67l7 52h-81Z" className="fill-yellow" />
        <path d="M155 110v-6a14 14 0 0 1 28 0v6" strokeWidth={5} />
        <path d="M154 130v5m30-5v5m-22 6q7 9 14 0" strokeWidth={5} />
        <path stroke="#ff78a1" d="M146 141h6m34 0h6" />
      </g>
      <path
        d="M24 106q1 14 15 16-14 1-15 16-2-15-16-16 14-2 16-16Z"
        className="fill-yellow"
      />
      <path d="M216 30l8-10m-3 23 14-3M29 61l-12-5" />
    </svg>
  );
}
