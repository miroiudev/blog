import { cn } from "@miroiu.dev/utils/cn";

const HIDDEN_ON_ACTION =
  "group-has-[button:hover]/stack:hidden group-has-[button:focus-visible]/stack:hidden";
const SHOWN_ON_ACTION =
  "hidden group-has-[button:hover]/stack:block group-has-[button:focus-visible]/stack:block";

interface PagePalProps {
  isHappy: boolean;
  className?: string;
}

export function PagePal({ isHappy, className }: PagePalProps) {
  return (
    <svg
      viewBox="0 -2 136 68"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 35l-11-2m15-6-8-9M116 34l11-5m-15-3 5-10" />
      <g transform="rotate(-7 68 35)">
        <path
          d="M44 9h44l18 17v25q0 6-6 6H44q-6 0-6-6V15q0-6 6-6Z"
          fill="var(--ink)"
        />
        <path
          d="M40 6h44l18 17v25q0 6-6 6H40q-6 0-6-6V12q0-6 6-6Z"
          className="fill-pink"
        />
        <path d="M84 6v12q0 5 5 5h13Z" fill="white" />
        <g
          className={cn(isHappy ? "hidden" : HIDDEN_ON_ACTION)}
          strokeWidth="5"
        >
          <path d="M52 27v5m28-5v5" />
        </g>
        <path
          className={cn(!isHappy && SHOWN_ON_ACTION)}
          d="M47 31q5-10 10 0m18 0q5-10 10 0"
        />
        <path d="M60 34q6 10 12 0" />
        <path stroke="#e9558b" strokeWidth="4" d="M45 36h5m32 0h5" />
      </g>
    </svg>
  );
}
