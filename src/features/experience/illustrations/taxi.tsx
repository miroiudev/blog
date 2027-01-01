import { cn } from "@miroiu.dev/utils/cn";

interface TaxiProps {
  className?: string;
}

export function Taxi({ className }: TaxiProps) {
  return (
    <svg
      viewBox="0 0 260 180"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M15 144h230M32 144V84h26V47h38v97M167 144V68h30v24h30v52"
        fill="#ffd7eb"
      />
      <path d="M69 59v6m14-6v6m-14 9v6m14-6v6m96-1v6m32 18v6M78 47V34" />
      <path
        d="M129 28c-31 0-27 31 0 49 27-18 31-49 0-49Z"
        transform="translate(0 -14)"
        className="fill-mint"
      />
      <circle cx="129" cy="33" r="7" className="fill-paper" />
      <g className="taxi-drive">
        <rect
          x="109"
          y="69"
          width="39"
          height="16"
          rx="4"
          className="fill-white"
        />
        <path d="M118 77h21" />
        <path
          d="M31 135v-22q0-8 12-9l26-2 23-19q6-5 15-5h42q8 0 13 6l21 20 29 5q13 2 13 14v12q0 6-7 6H38q-7 0-7-6Z"
          className="fill-yellow"
        />
        <path
          d="M83 104l19-18h18v18Zm45 0V86h24l18 18Z"
          className="fill-paper"
        />
        <path d="M34 115h7m171 5h9" strokeWidth={5} />
        <path
          d="M95 114h56m-49 7h42"
          strokeWidth={7}
          strokeLinecap="butt"
          strokeDasharray="7 7"
        />
        <g className="fill-current">
          <circle cx="70" cy="139" r="18" />
          <circle cx="184" cy="139" r="18" />
        </g>
        <g className="fill-paper">
          <circle cx="70" cy="139" r="10" />
          <circle cx="184" cy="139" r="10" />
        </g>
      </g>
      <path
        d="M29 157h190M15 102h6m-14 13h12M200 25q1 15 15 16-14 2-15 16-2-14-16-16 14-1 16-16Z"
        className="fill-yellow"
      />
    </svg>
  );
}
