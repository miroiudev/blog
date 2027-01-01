import { cn } from "@miroiu.dev/utils/cn";

interface PaintRollerProps {
  className?: string;
}

export function PaintRoller({ className }: PaintRollerProps) {
  return (
    <svg
      viewBox="0 0 112 112"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-7 54 62)">
        <rect
          x="7"
          y="24"
          width="87"
          height="70"
          rx="9"
          className="fill-current"
        />
        <rect
          x="4"
          y="20"
          width="87"
          height="70"
          rx="9"
          className="fill-paper"
        />
        <path d="M4 39V29q0-9 9-9h69q9 0 9 9v10Z" className="fill-purple" />
        <path d="M14 30h1m8 0h1m8 0h1M14 49h17m-17 9h11m-11 9h14m-14 9h10" />
        <path d="M39 88V57h39v31" className="fill-pink stroke-none" />
      </g>
      <g transform="rotate(8 70 66)" className="work-note-part paint-roller">
        <path d="M90 55h9v16H72v9" />
        <rect
          x="42"
          y="44"
          width="50"
          height="21"
          rx="6"
          className="fill-pink"
        />
        <path d="M49 51h23" className="stroke-white" />
        <rect
          x="65"
          y="78"
          width="14"
          height="29"
          rx="5"
          className="fill-yellow"
        />
      </g>
      <path
        d="M91 3q1 12 13 14-12 1-13 14-2-12-14-14Q89 15 91 3Z"
        className="fill-yellow"
      />
    </svg>
  );
}
