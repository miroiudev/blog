import { Sparkle } from "@miroiu.dev/components/illustrations/sparkle";
import { cn } from "@miroiu.dev/utils/cn";

const BUTTONS = [
  { cx: 208, cy: 69, fill: "var(--yellow)" },
  { cx: 225, cy: 86, fill: "#ff85ba" },
  { cx: 191, cy: 86, fill: "#8deec2" },
  { cx: 208, cy: 103, fill: "#aca2ff" },
];

interface GameControllerProps {
  className?: string;
}

export function GameController({ className }: GameControllerProps) {
  return (
    <svg
      viewBox="0 0 300 185"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M153 78C146 34 174 49 185 29S160 6 154 23C143 5 118 15 130 34Q139 45 150 51" />
      <g className="bounce-part controller-body">
        <g transform="rotate(-9 150 100)" className="sticker-shadow">
          <path
            d="M104 48Q68 46 62 81L51 135Q46 164 69 165Q81 166 96 148L113 128H187L204 148Q219 166 231 165Q254 164 249 135L238 81Q232 46 196 48Z"
            className="fill-paper"
          />
          <path d="M84 79V66H99V79H112V94H99V107H84V94H71V79Z" fill="#373336" />
          <path d="M133 81h10m14 0h10" strokeWidth={6} />
          <circle cx="124" cy="111" r="13" fill="#393638" />
          <circle cx="176" cy="111" r="13" fill="#393638" />
          <circle
            cx="124"
            cy="111"
            r="7"
            strokeWidth={1.8}
            className="stroke-paper"
          />
          <circle
            cx="176"
            cy="111"
            r="7"
            strokeWidth={1.8}
            className="stroke-paper"
          />
          {BUTTONS.map(({ cx, cy, fill }, index) => (
            <circle
              key={fill}
              cx={cx}
              cy={cy}
              r={7.5}
              fill={fill}
              className="controller-button"
              style={{ animationDelay: `${index * 90}ms` }}
            />
          ))}
        </g>
      </g>
      <path d="m57 55-17-7m26-3L54 29m25 7-3-13M247 45l12-12m-5 25 15-3" />
      <Sparkle x={281} y={109} scale={0.8} className="fill-yellow" />
      <Sparkle x={35} y={108} scale={0.55} className="fill-paper" />
    </svg>
  );
}
