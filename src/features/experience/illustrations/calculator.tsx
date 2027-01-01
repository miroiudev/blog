import { cn } from "@miroiu.dev/utils/cn";

const KEY_COLUMNS = [70, 92, 114, 136];
const KEY_ROWS = [75, 95, 115];
const OPERATOR_COLUMN = 136;

interface CalculatorProps {
  className?: string;
}

export function Calculator({ className }: CalculatorProps) {
  return (
    <svg
      viewBox="0 0 256 160"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-9 115 80)">
        <rect
          x="63"
          y="20"
          width="105"
          height="128"
          rx="12"
          className="fill-current"
        />
        <rect
          x="58"
          y="15"
          width="105"
          height="128"
          rx="12"
          className="fill-mint"
        />
        <rect
          x="69"
          y="26"
          width="83"
          height="39"
          rx="6"
          className="fill-paper"
        />
        <path d="M95 38v6m31-6v6" strokeWidth={5} className="blink-eyes" />
        <path d="M104 50q6 8 13 0" />
        <path stroke="#ff78a1" strokeWidth={5} d="M85 49h5m41 0h5" />
        {KEY_ROWS.map((y) =>
          KEY_COLUMNS.map((x) => (
            <rect
              key={`${x},${y}`}
              x={x}
              y={y}
              width="15"
              height="14"
              rx="3"
              strokeWidth={2.6}
              className={x === OPERATOR_COLUMN ? "fill-pink" : "fill-white"}
            />
          )),
        )}
      </g>
      <g className="school-part pencil-wiggle">
        <g transform="rotate(29 183 83)">
          <rect
            x="170"
            y="21"
            width="26"
            height="100"
            rx="6"
            className="fill-purple"
          />
          <path d="M170 40V26q0-6 6-6h14q6 0 6 6v14Z" className="fill-pink" />
          <path d="M170 40h26v9h-26Z" className="fill-white" />
          <path d="M183 49v65" />
          <path d="M170 115h26l-13 29Z" fill="#ffdbb0" />
          <path d="m179 135 4 9 4-9Z" className="fill-current" />
        </g>
      </g>
      <path d="M20 52h18m-9-9v18m-4 44 12 12m0-12-12 12M176 14h13m-13 8h13" />
    </svg>
  );
}
