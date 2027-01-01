import { Sparkle } from "@miroiu.dev/components/illustrations/sparkle";
import { cn } from "@miroiu.dev/utils/cn";

const STAR_PATH =
  "M0 -5L1.6 -1.01L5.9 -0.72L2.59 2.04L3.64 6.22L0 3.93L-3.64 6.22L-2.59 2.04L-5.9 -0.72L-1.6 -1.01Z";

const EU_STARS = Array.from({ length: 12 }, (_, index) => {
  const angle = (index * Math.PI) / 6;

  return {
    x: (143 + 34 * Math.sin(angle)).toFixed(2),
    y: (77.8 - 34 * Math.cos(angle)).toFixed(2),
  };
});

interface PassportProps {
  className?: string;
}

export function Passport({ className }: PassportProps) {
  return (
    <svg
      viewBox="0 0 300 185"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M22 133Q32 86 56 105T40 125Q18 121 89 76M168 98Q260 119 272 49"
        strokeDasharray="6 8"
        strokeWidth={3}
        className="passport-route"
      />
      <g className="bounce-part passport-book">
        <g transform="rotate(-10 137 95)">
          <g className="sticker-shadow">
            <rect
              x="76"
              y="23"
              width="122"
              height="144"
              rx="12"
              fill="#455bd5"
            />
            <path d="M90 24v142" strokeWidth={2} />
            {EU_STARS.map(({ x, y }) => (
              <path
                key={`${x},${y}`}
                d={STAR_PATH}
                transform={`translate(${x} ${y})`}
                fill="#ffdf4a"
                className="stroke-none"
              />
            ))}
            <path
              d="M128 74Q133 66 143 76Q153 66 158 74Q166 85 143 97Q120 85 128 74Z"
              strokeWidth={2.7}
              className="fill-yellow"
            />
            <text
              x="144"
              y="141"
              textAnchor="middle"
              fontSize={17}
              className="fill-paper stroke-none font-sans font-black"
            >
              Erasmus+
            </text>
          </g>
        </g>
      </g>
      <g className="bounce-part passport-plane">
        <g transform="rotate(8 228 49)" className="sticker-shadow">
          <path d="M173 38 274 13 234 95 219 61Z" className="fill-surface" />
          <path d="M219 61 205 79 206 54 274 13Z" className="fill-pink" />
          <path d="M205 79 225 72" />
        </g>
      </g>
      <Sparkle x={34} y={53} scale={0.9} className="fill-yellow" />
      <Sparkle x={246} y={142} scale={0.65} className="fill-paper" />
      <Sparkle x={67} y={21} scale={0.4} className="fill-paper" />
    </svg>
  );
}
