import { cn } from "@miroiu.dev/utils/cn";

interface InsurancePolicyProps {
  className?: string;
}

export function InsurancePolicy({ className }: InsurancePolicyProps) {
  return (
    <svg
      viewBox="0 0 112 112"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-11 47 54)">
        <rect
          x="16"
          y="11"
          width="63"
          height="86"
          rx="6"
          className="fill-current"
        />
        <rect
          x="12"
          y="7"
          width="63"
          height="86"
          rx="6"
          className="fill-surface"
        />
        <path d="M12 30V13q0-6 6-6h51q6 0 6 6v17Z" className="fill-pink" />
        <path d="M21 19h8m-4-4v8m13-4h25M22 41h19M22 50h16M22 59h12M21 81l9-10-2 9 9-5" />
      </g>
      <g className="work-note-part policy-shield">
        <g transform="rotate(9 73 70)">
          <path
            d="M76 35q16 12 32 12 0 46-32 58-32-12-32-58 16 0 32-12Z"
            className="fill-current"
          />
          <path
            d="M73 31q16 12 32 12 0 46-32 58-32-12-32-58 16 0 32-12Z"
            className="fill-mint"
          />
          <path d="m57 64 12 12 21-24" strokeWidth={7} />
        </g>
      </g>
      <path d="M87 19 93 7m3 17 11-4" />
    </svg>
  );
}
